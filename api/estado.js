// Sincronização dos checklists entre navegadores e aparelhos.
//
// DATABASE_URL  : connection string do Postgres (ex.: Supabase). Sem ela, o site
//                 continua salvando só no navegador ({ modo: 'local' }).
// SENHA_ACESSO  : obrigatória para ligar a sincronização. Ver e salvar pedem essa
//                 senha, porque o histórico tem nomes de clientes.
//
// Guarda o estado inteiro (tarefas abertas, histórico e checklists padrão) numa
// linha da tabela checklists_estado. Cada gravação informa a versão em que se
// baseou; se outra gravação chegou antes, responde 409 com a versão atual para o
// navegador juntar as duas e tentar de novo.
const { Pool } = require('pg');
const crypto = require('crypto');

const ID = 'principal';
let pool;
let tabelaPronta = false;

function getPool() {
  const url = process.env.DATABASE_URL;
  if (!url) return null;
  if (!pool) {
    const isLocal = /localhost|127\.0\.0\.1/.test(url);
    pool = new Pool({ connectionString: url, ssl: isLocal ? false : { rejectUnauthorized: false }, max: 1 });
  }
  return pool;
}

async function garantirTabela(p) {
  if (tabelaPronta) return;
  await p.query(`
    CREATE TABLE IF NOT EXISTS checklists_estado (
      id TEXT PRIMARY KEY,
      dados JSONB NOT NULL,
      versao INTEGER NOT NULL,
      atualizado_em TIMESTAMPTZ NOT NULL DEFAULT now()
    )`);
  tabelaPronta = true;
}

function enviar(res, status, obj) {
  res.statusCode = status;
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('Cache-Control', 'no-store');
  res.end(JSON.stringify(obj));
}

function senhaConfere(recebida) {
  const hash = s => crypto.createHash('sha256').update(String(s)).digest();
  return crypto.timingSafeEqual(hash(recebida), hash(process.env.SENHA_ACESSO));
}

function lerCorpo(req) {
  if (req.body && typeof req.body === 'object') return Promise.resolve(req.body);
  if (typeof req.body === 'string') return Promise.resolve(JSON.parse(req.body || '{}'));
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', c => { raw += c; if (raw.length > 4e6) reject(new Error('grande demais')); });
    req.on('end', () => { try { resolve(JSON.parse(raw || '{}')); } catch (e) { reject(e); } });
    req.on('error', reject);
  });
}

const estadoValido = d => d && typeof d === 'object' && d.templates && typeof d.templates === 'object'
  && Array.isArray(d.open) && Array.isArray(d.history);

module.exports = async (req, res) => {
  const p = getPool();
  if (!p) return enviar(res, 200, { modo: 'local' });
  if (!process.env.SENHA_ACESSO) {
    return enviar(res, 200, { modo: 'local', aviso: 'Defina SENHA_ACESSO na Vercel para ligar a sincronização.' });
  }

  let senha = req.headers['x-senha'] || '';
  try { senha = decodeURIComponent(senha); } catch { /* usa como veio */ }
  if (!senhaConfere(senha)) return enviar(res, 401, { erro: 'Senha incorreta' });

  try {
    await garantirTabela(p);

    if (req.method === 'GET') {
      const { rows } = await p.query('SELECT dados, versao FROM checklists_estado WHERE id = $1', [ID]);
      return enviar(res, 200, { modo: 'nuvem', dados: rows[0] ? rows[0].dados : null, versao: rows[0] ? rows[0].versao : 0 });
    }

    if (req.method === 'PUT') {
      let body;
      try { body = await lerCorpo(req); } catch { return enviar(res, 400, { erro: 'Corpo inválido' }); }
      if (!estadoValido(body.dados)) return enviar(res, 400, { erro: 'Estado inválido' });
      const base = Number(body.versao) || 0;

      const c = await p.connect();
      try {
        await c.query('BEGIN');
        const { rows } = await c.query('SELECT dados, versao FROM checklists_estado WHERE id = $1 FOR UPDATE', [ID]);
        const atual = rows[0] ? rows[0].versao : 0;
        if (atual !== base) {
          await c.query('ROLLBACK');
          return enviar(res, 409, { erro: 'Versão desatualizada', dados: rows[0] ? rows[0].dados : null, versao: atual });
        }
        const nova = atual + 1;
        await c.query(
          `INSERT INTO checklists_estado (id, dados, versao, atualizado_em) VALUES ($1, $2, $3, now())
           ON CONFLICT (id) DO UPDATE SET dados = EXCLUDED.dados, versao = EXCLUDED.versao, atualizado_em = now()`,
          [ID, body.dados, nova]);
        await c.query('COMMIT');
        return enviar(res, 200, { ok: true, versao: nova });
      } catch (e) {
        await c.query('ROLLBACK').catch(() => {});
        throw e;
      } finally {
        c.release();
      }
    }

    res.setHeader('Allow', 'GET, PUT');
    return enviar(res, 405, { erro: 'Método não permitido' });
  } catch (e) {
    console.error(e);
    return enviar(res, 500, { erro: 'Erro no banco de dados' });
  }
};
