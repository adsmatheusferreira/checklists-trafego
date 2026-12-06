/* =========================================================
   Tipos de tarefa e checklists padrão
   ========================================================= */
const ICONS = {
  criativo:'<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>',
  campanha:'<path d="M4.5 16.5c-1.5 1.26-2 5-2 5s3.74-.5 5-2c.71-.84.7-2.13-.09-2.91a2.18 2.18 0 0 0-2.91-.09z"/><path d="m12 15-3-3a22 22 0 0 1 2-3.95A12.88 12.88 0 0 1 22 2c0 2.72-.78 7.5-6 11a22.35 22.35 0 0 1-4 2z"/><path d="M9 12H4s.55-3.03 2-4c1.62-1.08 5 0 5 0"/><path d="M12 15v5s3.03-.55 4-2c1.08-1.62 0-5 0-5"/>',
  otimizacao:'<path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/>',
  pagina:'<rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18M9 21V9"/>',
  publico:'<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  distribuicao:'<path d="m12 2 10 5-10 5L2 7z"/><path d="m2 17 10 5 10-5M2 12l10 5 10-5"/>'
};
const UI = {
  play:'<path d="M7 4.5v15l12-7.5z" fill="currentColor" stroke="none"/>',
  pause:'<rect x="6" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/><rect x="14" y="4.5" width="4" height="15" rx="1" fill="currentColor" stroke="none"/>',
  check:'<path d="M20 6 9 17l-5-5"/>',
  x:'<path d="M18 6 6 18M6 6l12 12"/>',
  trash:'<path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6"/>',
  lock:'<rect x="4" y="11" width="16" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>',
  alert:'<path d="M12 9v4M12 17h.01"/><path d="M10.3 3.9 1.8 18a2 2 0 0 0 1.7 3h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0z"/>',
  plus:'<path d="M12 5v14M5 12h14"/>',
  up:'<path d="m18 15-6-6-6 6"/>',
  down:'<path d="m6 9 6 6 6-6"/>',
  pencil:'<path d="M17 3a2.85 2.85 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z"/>',
  hourglass:'<path d="M5 22h14M5 2h14"/><path d="M17 22v-4.2a2 2 0 0 0-.6-1.4L12 12l-4.4 4.4a2 2 0 0 0-.6 1.4V22M7 2v4.2a2 2 0 0 0 .6 1.4L12 12l4.4-4.4a2 2 0 0 0 .6-1.4V2"/>',
  comment:'<path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"/>'
};
const svg = (p, s=18, sw=2) => `<svg width="${s}" height="${s}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="${sw}" stroke-linecap="round" stroke-linejoin="round">${p}</svg>`;

const TYPES = [
  {id:'criativo', name:'Subir criativo', color:'#ec4f8a', sections:[
    ['Preparação',[
      'Verificar se a planilha de criativos está preenchida corretamente',
      'Verificar se tem criativos com observações (ex: rodar em data específica)']],
    ['Configuração do anúncio',[
      'Selecionar a página e o perfil do Instagram corretos',
      'Conferir link de destino e UTMs',
      'Desativar "vários anunciantes" e melhorias automáticas não aprovadas',
      'Conferir a pré-visualização em todos os posicionamentos']],
    ['Publicação',[
      'Reportar criativos que não puderam subir (e o motivo)',
      'Ativar os anúncios e conferir se entraram em veiculação ou revisão',
      'Marcar as linhas como "Subido" na planilha']]
  ]},
  {id:'campanha', name:'Subir campanha', color:'#f37b1d', sections:[
    ['Antes de subir',[
      'Verificar o projeto (briefing, oferta e objetivo)',
      'Verificar se a planilha de criativos está preenchida corretamente',
      'Verificar se tem criativos com observações (ex: rodar em data específica)']],
    ['Estrutura',[
      'Montar/conferir a estrutura da campanha (campanha, conjuntos e anúncios)',
      'Verificar data de início e término',
      'Verificar se o orçamento está correto',
      'Verificar se o pixel e o evento de conversão estão corretos',
      'Verificar se todos os criativos foram subidos — se algum não puder subir, reportar']],
    ['Configuração do anúncio',[
      'Selecionar a página e o perfil do Instagram corretos',
      'Desativar "vários anunciantes" e melhorias automáticas não aprovadas',
      'Conferir a pré-visualização em todos os posicionamentos',
      'Conferir o link de destino e as UTMs dos anúncios']],
    ['Rastreamento',[
      'Verificar se a página está com pixel instalado e marcando os eventos de conversão',
      'Verificar se o produto está com o pixel e o token validados']],
    ['Publicação',[
      'Reportar criativos que não puderam subir (e o motivo)',
      'Ativar os anúncios e conferir se entraram em veiculação ou revisão',
      'Marcar as linhas como "Subido" na planilha',
      '(Se tiver data e horário definido) Criar tarefa no TARS para conferir a veiculação no dia programado']]
  ]},
  {id:'otimizacao', name:'Otimização diária', color:'#e2463f', sections:[
    ['Saúde da conta',[
      'Conferir se o pace diário está dentro do planejamento',
      'Conferir se as conversões e custo por conversões estão dentro da meta']],
    ['Análise',[
      'Analisar métricas-chave por conjunto (CPA/CAC, ROAS, CTR, CPM)',
      'Analisar cada anúncio dentro do seu conjunto',
      'Conferir sinais de fadiga e necessidade de novos criativos']],
    ['Ação',[
      'Pausar criativos ou estruturas fora da meta (com amostra suficiente)',
      'Avisar cliente/time se houver alerta',
      'Ajustar verba: escalar melhores e reduzir piores']]
  ]},
  {id:'pagina', name:'Teste de página', color:'#2a5bd7', sections:[
    ['Rastreamento',[
      'Conferir pixel instalado e disparando PageView',
      'Testar os eventos de conversão']],
    ['Publicação',[
      'Ativar e conferir a veiculação']]
  ]},
  {id:'publico', name:'Teste de público', color:'#2f8052', sections:[
    ['Planejamento',[
      'Conferir o tamanho estimado do público',
      'Criar ou atualizar o público (personalizado, semelhante ou interesse)',
      'Conferir exclusões (compradores, leads e sobreposição)']],
    ['Publicação',[
      'Ativar e conferir a veiculação']],
    ['Registro',[
      'Registrar o teste na planilha de Registro de Testes de Públicos',
      'Agendar a leitura do resultado']]
  ]},
  {id:'distribuicao', name:'Distribuição de conteúdo', color:'#7b4bc9', sections:[
    ['Distribuição',[
      'Analisar custo por seguidor, custo por visualização e retenção do gancho',
      'Pausar conteúdos acima do limite de custo',
      'Redistribuir verba entre as etapas',
      'Atualizar planilha de seguidores',
      'Verificar o gasto diário (Meta e Google)']]
  ]}
];
const TYPE = Object.fromEntries(TYPES.map(t => [t.id, t]));
const uid = () => Math.random().toString(36).slice(2, 10);
const defaultTemplate = id => TYPE[id].sections.flatMap(([sec, items]) => items.map(text => ({id:uid(), sec, text})));

/* =========================================================
   Estado (salvo no navegador)
   ========================================================= */
const KEY = 'checklists-trafego-v3';
let S;
const PWKEY = 'checklists-senha';
const SYNC = {mode:'?', ver:0, busy:false, again:false, st:'', aviso:'', timer:null, pendingRender:false};
function load(){ try{ const r = localStorage.getItem(KEY); return r ? JSON.parse(r) : null; }catch(e){ return null; } }
function store(){ try{ localStorage.setItem(KEY, JSON.stringify(S)); }catch(e){} }
function save(){ stamp(); snapshot(); store(); schedulePush(); }

/* ---------- Marcas para juntar dados de navegadores diferentes ----------
   A cada gravação, compara com a anterior: tarefa que mudou ganha "upd",
   checklist padrão que mudou ganha "tplUpd[tipo]", e o que saiu (tarefa
   concluída ou descartada, registro excluído do histórico) entra em "gone"
   para não voltar quando outro navegador ainda tiver a cópia antiga. */
let snap = null;
const hkey = h => h.id + '|' + h.end;
const taskSig = t => JSON.stringify({...t, upd:undefined});
function snapshot(){
  snap = {open:new Map(S.open.map(t => [t.id, taskSig(t)])),
          tpl:Object.fromEntries(Object.entries(S.templates).map(([k, v]) => [k, JSON.stringify(v)])),
          hist:new Set(S.history.map(hkey))};
}
function stamp(){
  if(!snap) return;
  const now = Date.now();
  S.gone = S.gone || {tasks:[], hist:[]}; S.tplUpd = S.tplUpd || {};
  S.open.forEach(t => { if(snap.open.get(t.id) !== taskSig(t)) t.upd = now; });
  const ids = new Set(S.open.map(t => t.id));
  snap.open.forEach((_, id) => { if(!ids.has(id) && !S.gone.tasks.includes(id)) S.gone.tasks.push(id); });
  Object.entries(S.templates).forEach(([k, v]) => { if(snap.tpl[k] !== JSON.stringify(v)) S.tplUpd[k] = now; });
  const keys = new Set(S.history.map(hkey));
  snap.hist.forEach(k => { if(!keys.has(k) && !S.gone.hist.includes(k)) S.gone.hist.push(k); });
  S.gone.tasks = S.gone.tasks.slice(-1000); S.gone.hist = S.gone.hist.slice(-1000);
}
/* Junta o estado deste navegador (L) com o do banco (R) sem perder nada dos dois */
function mergeState(L, R){
  const uniq = a => [...new Set(a)];
  const gone = {tasks:uniq([...(L.gone?.tasks || []), ...(R.gone?.tasks || [])]).slice(-1000),
                hist:uniq([...(L.gone?.hist || []), ...(R.gone?.hist || [])]).slice(-1000)};
  const goneT = new Set(gone.tasks), goneH = new Set(gone.hist);
  const hist = new Map();
  [...(R.history || []), ...(L.history || [])].forEach(h => { if(!goneH.has(hkey(h))) hist.set(hkey(h), h); });
  const history = [...hist.values()].sort((a, b) => a.end - b.end);
  const done = new Set(history.map(h => h.id));
  const open = new Map(), when = t => t.upd || t.created || 0;
  [...(R.open || []), ...(L.open || [])].forEach(t => {
    if(goneT.has(t.id) || done.has(t.id)) return;
    const cur = open.get(t.id);
    if(!cur || when(t) > when(cur)) open.set(t.id, t);
  });
  const templates = {}, tplUpd = {};
  uniq([...Object.keys(R.templates || {}), ...Object.keys(L.templates || {})]).forEach(k => {
    const lu = L.tplUpd?.[k] || 0, ru = R.tplUpd?.[k] || 0;
    const useL = !R.templates?.[k] || (L.templates?.[k] && lu > ru);
    templates[k] = useL ? L.templates[k] : R.templates[k];
    tplUpd[k] = Math.max(lu, ru);
  });
  return {...L, templates, tplUpd, gone, history, tplv:Math.max(L.tplv || 1, R.tplv || 1),
          open:[...open.values()].sort((a, b) => (b.created || 0) - (a.created || 0))};
}
const syncPart = st => ({templates:st.templates, open:st.open, history:st.history, gone:st.gone || {tasks:[], hist:[]}, tplUpd:st.tplUpd || {}, tplv:st.tplv});

function newTask(type, name, client, link){
  return {id:uid(), type, name, client:client||'', link:link||'', created:Date.now(), acc:0, run:null,
          comment:'', susp:null, waitAcc:0, wait:'', wasRun:false,
          items:S.templates[type].map(it => ({id:it.id, sec:it.sec, text:it.text, st:'todo', note:''}))};
}

function seed(){
  S = {templates:{}, open:[], history:[], sel:null, view:'andamento', period:30, tplv:4};
  TYPES.forEach(t => S.templates[t.id] = defaultTemplate(t.id));
  save();
}

/* Checklists salvos antes da seção "Publicação" em Teste de página e Teste de público */
function migrate(){
  const v = S.tplv || 1;
  if(v >= 4) return;
  if(v < 2){
    (S.templates.pagina || []).forEach(i => { if(i.text === 'Ativar e conferir a veiculação' && i.sec === 'Rastreamento') i.sec = 'Publicação'; });
    (S.templates.publico || []).forEach(i => { if(i.sec === 'Montagem') i.sec = 'Publicação'; });
  }
  /* v3: "Subir campanha" ganha todos os itens de "Subir criativo" */
  const list = S.templates.campanha;
  if(list && v < 3){
    const place = (text, sec, rules) => {
      if(list.some(i => i.text === text)) return;
      let at = -1;
      for(const [kind, val] of rules){
        if(kind === 'after-text') at = list.findIndex(i => i.text === val) + 1;
        else if(kind === 'after-sec'){ list.forEach((i, k) => { if(i.sec === val) at = k + 1; }); }
        else if(kind === 'before-sec') at = list.findIndex(i => i.sec === val);
        if(at > 0 || (kind === 'before-sec' && at === 0)) break;
        at = -1;
      }
      list.splice(at < 0 ? list.length : at, 0, {id:uid(), sec, text});
    };
    const OBS = 'Verificar se tem criativos com observações (ex: rodar em data específica)';
    const PAG = 'Selecionar a página e o perfil do Instagram corretos', UTM = 'Conferir link de destino e UTMs';
    const VAR = 'Desativar "vários anunciantes" e melhorias automáticas não aprovadas';
    const REP = 'Reportar criativos que não puderam subir (e o motivo)';
    place(OBS, 'Antes de subir', [['after-text','Verificar se a planilha de criativos está preenchida corretamente'], ['after-sec','Antes de subir']]);
    place(PAG, 'Configuração do anúncio', [['after-sec','Configuração do anúncio'], ['after-sec','Estrutura']]);
    place(UTM, 'Configuração do anúncio', [['after-text',PAG]]);
    place(VAR, 'Configuração do anúncio', [['after-text',UTM]]);
    place('Conferir a pré-visualização em todos os posicionamentos', 'Configuração do anúncio', [['after-text',VAR]]);
    place(REP, 'Publicação', [['before-sec','Publicação']]);
    place('Ativar os anúncios e conferir se entraram em veiculação ou revisão', 'Publicação', [['after-text',REP]]);
    place('Marcar as linhas como "Subido" na planilha', 'Publicação', [['after-text','Verificar se a campanha, os conjuntos e os anúncios estão ativos'], ['after-sec','Publicação']]);
  }
  /* v4: revisão dos padrões de Subir campanha, Otimização diária e Distribuição */
  const drop = (type, texts) => { if(S.templates[type]) S.templates[type] = S.templates[type].filter(i => !texts.includes(i.text)); };
  const renameItem = (type, from, to) => (S.templates[type] || []).forEach(i => { if(i.text === from && !S.templates[type].some(j => j.text === to)) i.text = to; });
  const addEnd = (type, sec, text) => {
    const l = S.templates[type]; if(!l || l.some(i => i.text === text)) return;
    let at = l.length; l.forEach((i, k) => { if(i.sec === sec) at = k + 1; });
    l.splice(at, 0, {id:uid(), sec, text});
  };
  if(v < 4){
    const UTMS = 'Conferir o link de destino e as UTMs dos anúncios';
    const hadUtm = (S.templates.campanha || []).some(i => ['Conferir link de destino e UTMs', 'Conferir as UTMs dos anúncios'].includes(i.text));
    drop('campanha', ['Se for projeto novo, verificar se a configuração está correta na Hotmart', 'Conferir link de destino e UTMs',
      'Conferir as UTMs dos anúncios', 'Verificar se a campanha, os conjuntos e os anúncios estão ativos']);
    if(hadUtm) addEnd('campanha', 'Configuração do anúncio', UTMS);
    renameItem('campanha', '(Se tiver data e horário definido) Criar tarefa no TARS para conferir se está rodando ou pausado',
      '(Se tiver data e horário definido) Criar tarefa no TARS para conferir a veiculação no dia programado');
    drop('otimizacao', ['Conferir o gasto de ontem vs. orçamento planejado', 'Ajustar verba: escalar vencedores e reduzir perdedores']);
    addEnd('distribuicao', 'Distribuição', 'Verificar o gasto diário (Meta e Google)');
  }
  S.tplv = 4; save();
}

S = load();
if(!S || !S.templates) seed(); else migrate();
snapshot();

/* =========================================================
   Sincronização com o banco (opcional: só com DATABASE_URL e
   SENHA_ACESSO configuradas na Vercel)
   ========================================================= */
const getPw = () => { try{ return localStorage.getItem(PWKEY) || ''; }catch(e){ return ''; } };
async function api(method, body){
  const r = await fetch('/api/estado', {method, cache:'no-store',
    headers:{'Content-Type':'application/json', 'x-senha':encodeURIComponent(getPw())},
    body: body ? JSON.stringify(body) : undefined});
  let json = {}; try{ json = await r.json(); }catch(e){}
  return {status:r.status, json};
}
function setSync(st){ SYNC.st = st; const el = document.getElementById('sync'); if(el) el.outerHTML = syncChip(); }
function syncChip(){
  const m = SYNC.mode, st = SYNC.st;
  if(m === 'senha') return `<button class="sync warn" id="sync" data-act="pw-open">${svg(UI.lock,13,2.4)} Entrar para sincronizar</button>`;
  if(m === 'nuvem'){
    if(st === 'saving') return `<span class="sync" id="sync"><span class="sdot busy"></span>Salvando…</span>`;
    if(st === 'offline') return `<span class="sync warn" id="sync" title="As mudanças ficam neste navegador e vão para a nuvem quando a conexão voltar">${svg(UI.alert,13)} Sem conexão · salvo neste navegador</span>`;
    return `<span class="sync ok" id="sync" title="Os dados aparecem iguais em qualquer navegador">${svg(UI.check,13,2.6)} Sincronizado</span>`;
  }
  if(m === 'local' && SYNC.aviso) return `<span class="sync warn" id="sync" title="${esc(SYNC.aviso)}">${svg(UI.alert,13)} Salvo só neste navegador</span>`;
  return `<span id="sync" hidden></span>`;
}
const safeToRender = () => {
  const a = document.activeElement;
  return !(a && /^(INPUT|TEXTAREA|SELECT)$/.test(a.tagName)) && !document.getElementById('overlay').classList.contains('show') && !tplEdit;
};
function applyRemote(R){
  S = mergeState(S, R); snapshot(); store();
  if(safeToRender()) render(); else SYNC.pendingRender = true;
}
async function pull(){
  if(SYNC.busy || SYNC.timer) return;
  SYNC.busy = true;
  let push = false;
  try{
    const {status, json} = await api('GET');
    if(status === 401){ SYNC.mode = 'senha'; setSync(''); if(getPw()) askPassword('Senha incorreta. Tente de novo.'); else askPassword(); return; }
    if(status !== 200) throw new Error(status);
    if(json.modo !== 'nuvem'){ SYNC.mode = 'local'; SYNC.aviso = json.aviso || ''; setSync(''); return; }
    const first = SYNC.mode !== 'nuvem';
    SYNC.mode = 'nuvem';
    if(json.dados && (first || json.versao !== SYNC.ver)){
      applyRemote(json.dados);
      push = JSON.stringify(syncPart(S)) !== JSON.stringify(syncPart(json.dados));
      if(first && push) toast('Dados deste navegador juntados com os da nuvem');
    } else if(!json.dados) push = true;
    SYNC.ver = json.versao;
    setSync('ok');
  }catch(e){ if(SYNC.mode === 'nuvem') setSync('offline'); }
  finally{ SYNC.busy = false; }
  if(push) pushNow();
}
function schedulePush(){
  if(SYNC.mode !== 'nuvem') return;
  clearTimeout(SYNC.timer);
  SYNC.timer = setTimeout(() => { SYNC.timer = null; pushNow(); }, 700);
}
async function pushNow(){
  if(SYNC.mode !== 'nuvem') return;
  if(SYNC.busy){ SYNC.again = true; return; }
  SYNC.busy = true; setSync('saving');
  try{
    for(let tries = 0; tries < 5; tries++){
      const {status, json} = await api('PUT', {dados:syncPart(S), versao:SYNC.ver});
      if(status === 200){ SYNC.ver = json.versao; setSync('ok'); break; }
      if(status === 409){ if(json.dados) applyRemote(json.dados); SYNC.ver = json.versao; continue; }
      if(status === 401){ SYNC.mode = 'senha'; setSync(''); askPassword('A senha mudou. Digite a nova senha.'); break; }
      throw new Error(status);
    }
  }catch(e){
    setSync('offline');
    clearTimeout(SYNC.retry); SYNC.retry = setTimeout(pushNow, 15000);
  }finally{ SYNC.busy = false; }
  if(SYNC.again){ SYNC.again = false; pushNow(); }
}
let modalKind = null;
function askPassword(err){
  if(document.getElementById('overlay').classList.contains('show') && modalKind !== 'senha') return;
  modalKind = 'senha';
  document.getElementById('modal').innerHTML = `
    <div class="mh"><h3>Sincronizar</h3><button class="iconbtn" data-act="close" title="Fechar">${svg(UI.x,16)}</button></div>
    <p style="margin:0 0 14px;color:var(--ink-2);line-height:1.5">Digite a senha de acesso para ver e salvar as tarefas, o histórico e os checklists padrão em qualquer navegador. O que já está neste navegador é juntado com o que está na nuvem.</p>
    <div class="fields"><label class="full">Senha de acesso<input type="password" id="pw" autocomplete="current-password"></label></div>
    <div class="mf"><span class="err" id="pw-err">${esc(err || '')}</span><div class="r"><button class="btn ghost" data-act="close">Agora não</button><button class="btn" data-act="pw-ok">Entrar</button></div></div>`;
  document.getElementById('overlay').classList.add('show');
  setTimeout(() => document.getElementById('pw')?.focus(), 30);
}
function submitPassword(){
  const v = document.getElementById('pw').value;
  if(!v){ document.getElementById('pw-err').textContent = 'Digite a senha.'; return; }
  try{ localStorage.setItem(PWKEY, v); }catch(e){}
  closeModal(); pull();
}
document.addEventListener('focusout', () => setTimeout(() => {
  if(SYNC.pendingRender && safeToRender()){ SYNC.pendingRender = false; render(); }
}, 0));
document.addEventListener('visibilitychange', () => { if(document.visibilityState === 'visible' && SYNC.mode === 'nuvem') pull(); });
window.addEventListener('online', () => { if(SYNC.mode === 'nuvem') pushNow(); });
setInterval(() => { if(document.visibilityState === 'visible' && SYNC.mode === 'nuvem') pull(); }, 15000);

/* =========================================================
   Utilidades
   ========================================================= */
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const elapsed = t => t.acc + (t.run ? Date.now() - t.run : 0);
const waited = t => (t.waitAcc || 0) + (t.susp ? Date.now() - t.susp : 0);
const waitTxt = t => 'Suspensa há ' + (Date.now() - t.susp < 60000 ? 'menos de 1 min' : fmtDur(Date.now() - t.susp)) + (t.waitAcc ? ` · ${fmtDur(waited(t))} aguardando no total` : '');
const pad = n => String(n).padStart(2, '0');
function fmtClock(ms){ const s = Math.floor(ms/1000); return `${pad(Math.floor(s/3600))}:${pad(Math.floor(s%3600/60))}:${pad(s%60)}`; }
function fmtDur(ms){
  if(!ms) return '—';
  const m = Math.round(ms/60000);
  if(ms < 60000) return Math.round(ms/1000) + ' s';
  if(m < 60) return m + ' min';
  return Math.floor(m/60) + ' h ' + (m%60 ? pad(m%60) + ' min' : '');
}
const MES = ['jan','fev','mar','abr','mai','jun','jul','ago','set','out','nov','dez'];
function fmtDate(ts){
  const d = new Date(ts), n = new Date();
  const hm = pad(d.getHours()) + ':' + pad(d.getMinutes());
  const day = x => new Date(x.getFullYear(), x.getMonth(), x.getDate()).getTime();
  const diff = Math.round((day(n) - day(d)) / 864e5);
  if(diff === 0) return 'hoje, ' + hm;
  if(diff === 1) return 'ontem, ' + hm;
  return d.getDate() + ' ' + MES[d.getMonth()] + ', ' + hm;
}
const progress = t => { const tot = t.items.length, ok = t.items.filter(i => i.st !== 'todo').length; return {tot, ok, pct: tot ? Math.round(ok/tot*100) : 0}; };
const inPeriod = h => S.period === 0 || h.end >= Date.now() - S.period * 864e5;
function typeAvg(type){
  const xs = S.history.filter(h => h.type === type && h.dur > 0 && h.end >= Date.now() - 90*864e5).map(h => h.dur);
  return xs.length ? xs.reduce((a,b)=>a+b,0)/xs.length : 0;
}
function toast(msg){
  const el = document.getElementById('toast'); el.textContent = msg; el.classList.add('show');
  clearTimeout(toast._t); toast._t = setTimeout(() => el.classList.remove('show'), 2800);
}
const typeIcon = (type, cls='') => `<span class="ticon ${cls}" style="background:${TYPE[type].color}">${svg(ICONS[type], cls==='lg'?22:18)}</span>`;

/* =========================================================
   Render
   ========================================================= */
function render(){
  const page = document.getElementById('page');
  const running = S.open.filter(t => t.run).length;
  const TITLES = {andamento:'Em andamento', historico:'Histórico', padroes:'Checklists padrão'};
  page.innerHTML = `
    <div class="ph">
      <div class="ph-l"><h1>${TITLES[S.view]}</h1>
        ${syncChip()}
        ${running ? `<span class="running-chip"><span class="dot"></span>${running === 1 ? '1 cronômetro rodando' : running + ' cronômetros rodando'}</span>` : ''}</div>
      <div class="ph-r">
        <div class="seg">
          <button class="${S.view==='andamento'?'on':''}" data-act="view" data-v="andamento">Em andamento<span class="n">${S.open.length}</span></button>
          <button class="${S.view==='historico'?'on':''}" data-act="view" data-v="historico">Histórico</button>
          <button class="${S.view==='padroes'?'on':''}" data-act="view" data-v="padroes">Checklists padrão</button>
        </div>
        <button class="btn" data-act="new">+ Nova tarefa</button>
      </div>
    </div>
    ${S.view === 'historico' ? `<div class="tabs"><div class="seg">${[[30,'30 dias'],[90,'90 dias'],[0,'Tudo']].map(([v,l]) => `<button class="${S.period===v?'on':''}" data-act="period" data-v="${v}">${l}</button>`).join('')}</div></div>` : ''}
    ${S.view === 'andamento' ? viewAndamento() : S.view === 'historico' ? viewHistorico() : viewPadroes()}
  `;
}

/* ----- Em andamento ----- */
function viewAndamento(){
  const kpis = '<div style="height:26px"></div>';
  if(!S.open.length){
    return kpis + `<div class="card empty"><h3>Nenhum checklist aberto</h3><p>Escolha o tipo de tarefa, dê um nome e o checklist padrão abre aqui.</p><button class="btn" data-act="new">+ Nova tarefa</button></div>`;
  }
  const t = S.open.find(x => x.id === S.sel) || S.open[0]; S.sel = t.id;
  const nSusp = S.open.filter(o => o.susp).length;
  const rows = S.open.map(o => {
    const p = progress(o);
    return `<div class="trow ${o.id===t.id?'on':''} ${o.susp?'is-susp':''}" data-act="sel" data-id="${o.id}">
      ${typeIcon(o.type)}
      <span class="tmain"><span class="tname">${esc(o.name)}</span>
        <span class="ttype">${o.susp ? '<span class="tag-susp">Suspensa</span> ' : ''}${TYPE[o.type].name} · ${p.ok}/${p.tot}</span>
        <span class="bar"><i style="width:${p.pct}%"></i></span></span>
      <span class="tside">
        <button class="mini-play ${o.run?'run':''}" data-act="play" data-id="${o.id}" title="${o.susp?'Retomar tarefa':(o.run?'Pausar':'Iniciar')+' cronômetro'}">${svg(o.run?UI.pause:UI.play, 12)}</button>
        <span class="clock-sm ${o.run?'run':''}" data-timer="${o.id}">${fmtClock(elapsed(o))}</span>
      </span>
    </div>`;
  }).join('');
  return kpis + `<div class="work">
    <div class="card list">
      <div class="list-h"><span class="lbl">Abertos agora</span><span class="muted" style="font-size:12px">${S.open.length} checklist${S.open.length>1?'s':''}${nSusp ? ` · ${nSusp} suspensa${nSusp>1?'s':''}` : ''}</span></div>
      ${rows}
      <button class="add-row" data-act="new">${svg(UI.plus,16)} Abrir outro checklist</button>
    </div>
    ${detail(t)}
  </div>`;
}

function vsInfo(t){
  const avg = typeAvg(t.type), el = elapsed(t);
  if(t.susp) return {cls:'warn', txt:'Suspensa — cronômetro pausado'};
  if(!t.run && t.acc === 0) return {cls:'warn', txt:'Cronômetro parado — dê play para registrar o tempo'};
  if(!avg) return {cls:'', txt: t.run ? 'Rodando' : 'Pausado'};
  if(el > avg) return {cls:'warn', txt:`${fmtDur(el - avg)} acima da média (${fmtDur(avg)})`};
  return {cls: t.run ? 'ok' : '', txt:`${t.run ? 'Rodando' : 'Pausado'} · média do tipo ${fmtDur(avg)}`};
}

function detail(t){
  const p = progress(t);
  const issues = t.items.filter(i => i.st === 'issue').length;
  const na = t.items.filter(i => i.st === 'na').length;
  const vs = vsInfo(t);
  const secs = [];
  t.items.forEach(it => { let s = secs.find(x => x.name === it.sec); if(!s){ s = {name:it.sec, items:[]}; secs.push(s); } s.items.push(it); });
  return `<div class="card detail" id="detail">
    <div class="dh">
      ${typeIcon(t.type, 'lg')}
      <div><div class="lbl">${TYPE[t.type].name}</div><div class="who">${p.tot} itens no checklist</div></div>
      <div class="dh-r">
        ${t.susp ? '' : `<button class="btn ghost sm" data-act="suspend" data-id="${t.id}" title="Pausa a tarefa enquanto espera uma validação">${svg(UI.hourglass,14)} Suspender</button>`}
        <button class="iconbtn" data-act="discard" data-id="${t.id}" title="Descartar checklist">${svg(UI.trash,16)}</button></div>
    </div>
    <h2 class="dtitle">${esc(t.name)}</h2>
    ${t.susp ? `<div class="susp">
      <span class="susp-ic">${svg(UI.hourglass,18)}</span>
      <div class="susp-t"><b>Suspensa · aguardando validação</b><span class="s" data-wait="${t.id}">${waitTxt(t)}</span></div>
      <input class="susp-in" data-wait-reason="${t.id}" value="${esc(t.wait)}" placeholder="Aguardando o quê? (opcional)" autocomplete="off">
      <button class="btn sm" data-act="resume" data-id="${t.id}">${svg(UI.play,12)} Retomar tarefa</button>
    </div>` : ''}
    <div class="meta">
      <div><div class="lbl">Cronômetro</div>
        <div class="timer-row"><span class="big-clock" data-timer="${t.id}">${fmtClock(elapsed(t))}</span>
          <button class="playbtn ${t.run?'run':''}" data-act="play" data-id="${t.id}">${svg(t.run?UI.pause:UI.play,13)}${t.run?'Pausar':(t.acc?'Retomar':'Iniciar')}</button></div>
        <div class="s ${vs.cls}" data-vs="${t.id}">${vs.txt}</div></div>
      <div><div class="lbl">Progresso</div><div class="big">${p.ok}/${p.tot}</div><div class="bar"><i style="width:${p.pct}%"></i></div></div>
      <div><div class="lbl">Aberta em</div><div class="mid">${fmtDate(t.created)}</div><div class="s">${na} ${na===1?'item':'itens'} N/A</div></div>
      <div><div class="lbl">Ocorrências</div><div class="mid" style="color:${issues?'var(--red)':'inherit'}">${issues}</div><div class="s">${issues ? 'reportadas nesta tarefa' : 'nada reportado'}</div></div>
    </div>
    <div class="comment">
      <label class="lbl" for="c-${t.id}">Comentários <span class="opt">(opcional)</span></label>
      <textarea class="cbox" id="c-${t.id}" data-comment="${t.id}" placeholder="Anotações sobre a tarefa: combinados com o cliente, links, o que ficou para depois…">${esc(t.comment)}</textarea>
    </div>
    <div class="checklist" id="checklist">
      ${secs.map(s => `<div class="csec">
        <div class="csec-h"><span class="lbl">${esc(s.name)}</span><span class="c">${s.items.filter(i=>i.st!=='todo').length}/${s.items.length}</span></div>
        ${s.items.map(it => itemRow(t, it)).join('')}
      </div>`).join('')}
    </div>
    <div class="dfoot">
      <span class="s">${p.tot - p.ok ? `Faltam ${p.tot - p.ok} ite${p.tot-p.ok===1?'m':'ns'} — marque como feito, N/A ou reporte` : 'Tudo conferido. Pode concluir.'}</span>
      <button class="btn" data-act="conclude" data-id="${t.id}">${svg(UI.check,15,2.6)} Concluir tarefa</button>
    </div>
  </div>`;
}

function itemRow(t, it){
  return `<div class="item st-${it.st}" data-item="${it.id}">
    <button class="chk" data-act="toggle" data-id="${t.id}" data-item="${it.id}" title="Marcar como feito">${it.st==='na' ? 'N/A' : svg(it.st==='issue'?UI.x:UI.check, 13, 3)}</button>
    <div class="itxt" data-act="toggle" data-id="${t.id}" data-item="${it.id}">${esc(it.text)}
      ${it.st === 'issue' ? `<textarea class="note" data-note="${it.id}" data-id="${t.id}" placeholder="O que aconteceu? Ex.: criativo AD07 sem 9:16, pedi ao design.">${esc(it.note)}</textarea>` : ''}
    </div>
    <div class="iacts">
      <button class="pill na" data-act="na" data-id="${t.id}" data-item="${it.id}">N/A</button>
      <button class="pill issue" data-act="issue" data-id="${t.id}" data-item="${it.id}">${it.st==='issue'?'Reportado':'Reportar'}</button>
    </div>
  </div>`;
}

/* ----- Histórico ----- */
function viewHistorico(){
  const H = S.history.filter(inPeriod).sort((a,b) => b.end - a.end);
  const timed = H.filter(h => h.dur > 0);
  const total = timed.reduce((a,h) => a + h.dur, 0);
  const issues = H.reduce((a,h) => a + h.issues.length, 0);
  const plabel = S.period ? `Últimos ${S.period} dias` : 'Todo o período';
  const hasDemo = S.history.some(h => h.demo);
  const typeRows = TYPES.map(T => {
    const xs = timed.filter(h => h.type === T.id).sort((a,b) => a.end - b.end);
    if(!xs.length) return `<tr><td><span class="tcell">${typeIcon(T.id)}${T.name}</span></td><td class="num muted">0</td><td class="num muted">—</td><td class="num muted">—</td><td></td><td></td></tr>`;
    const d = xs.map(h => h.dur), avg = d.reduce((a,b)=>a+b,0)/d.length;
    let trend = '<span class="trend flat">poucos dados</span>';
    if(d.length >= 4){
      const half = Math.floor(d.length/2);
      const old = d.slice(0, half).reduce((a,b)=>a+b,0)/half, rec = d.slice(-half).reduce((a,b)=>a+b,0)/half;
      const pct = Math.round((rec - old) / old * 100);
      trend = pct <= -3 ? `<span class="trend up">↓ ${Math.abs(pct)}% mais rápido</span>` : pct >= 3 ? `<span class="trend down">↑ ${pct}% mais lento</span>` : `<span class="trend flat">estável</span>`;
    }
    return `<tr>
      <td><span class="tcell">${typeIcon(T.id)}${T.name}</span></td>
      <td class="num">${xs.length}</td>
      <td class="num"><span class="avg">${fmtDur(avg)}</span></td>
      <td class="num muted">${fmtDur(Math.min(...d))} – ${fmtDur(Math.max(...d))}</td>
      <td>${spark(d.slice(-12), T.color, avg)}</td>
      <td>${trend}</td>
    </tr>`;
  }).join('');
  const rows = H.slice(0, 60).map(h => `<tr>
      <td><span class="tcell" style="font-weight:600">${typeIcon(h.type)}<span><b>${esc(h.name)}</b>${h.demo?'<span class="demo-tag">EXEMPLO</span>':''}<br><span class="muted" style="font-size:12px">${TYPE[h.type].name}</span>${h.comment ? `<span class="hcomment">${svg(UI.comment,12)}<span>${esc(h.comment)}</span></span>` : ''}</span></span></td>
      <td>${fmtDate(h.end)}</td>
      <td class="num"><b>${h.dur ? fmtDur(h.dur) : '<span class="muted">sem cronômetro</span>'}</b>${h.wait ? `<span class="hwait" title="${esc(h.waitReason || 'Tempo suspensa, aguardando validação')}">+ ${fmtDur(h.wait)} suspensa</span>` : ''}</td>
      <td class="num">${h.done}/${h.total}${h.na ? ` <span class="muted">· ${h.na} N/A</span>` : ''}</td>
      <td>${h.issues.length ? h.issues.map(i => `<span class="chip-issue" title="${esc(i.text)}">${svg(UI.alert,13)}${esc(i.note || i.text)}</span>`).join('<br>') : '<span class="muted">—</span>'}</td>
      <td class="hdel"><button class="iconbtn sm" data-act="hist-del" data-h="${esc(h.id)}" data-end="${h.end}" title="Excluir este registro do histórico">${svg(UI.trash,14)}</button></td>
    </tr>`).join('');
  return `
    <div class="kpis">
      <div class="card kpi hl"><div class="lbl">Tarefas concluídas</div><div class="v">${H.length}</div><div class="s">${plabel}</div></div>
      <div class="card kpi"><div class="lbl">Tempo médio</div><div class="v">${fmtDur(timed.length ? total/timed.length : 0)}</div><div class="s">Todos os tipos</div></div>
      <div class="card kpi"><div class="lbl">Horas registradas</div><div class="v">${(total/36e5).toFixed(1).replace('.',',')}<small>h</small></div><div class="s">Soma dos cronômetros</div></div>
      <div class="card kpi"><div class="lbl">Ocorrências reportadas</div><div class="v">${issues}</div><div class="s">${H.length ? Math.round(H.filter(h=>h.issues.length).length / H.length * 100) : 0}% das tarefas tiveram alguma</div></div>
    </div>
    <div class="hist-grid">
      <div class="card box">
        <div class="box-h"><div><h3 class="sec-title">Tempo médio por tipo de tarefa</h3><div class="sec-sub">${plabel} · barras = últimas execuções, linha = média · tendência compara a metade recente com a anterior</div></div></div>
        <div class="tbl-wrap"><table class="types-table" style="min-width:720px">
          <thead><tr><th>Tipo</th><th class="num">Concluídas</th><th class="num">Média</th><th class="num">Mais rápida – mais lenta</th><th>Últimas execuções</th><th>Tendência</th></tr></thead>
          <tbody>${typeRows}</tbody></table></div>
      </div>
      <div class="card box">
        <div class="box-h"><div><h3 class="sec-title">Tarefas concluídas</h3><div class="sec-sub">${H.length > 60 ? 'Mostrando as 60 mais recentes' : H.length + ' no período'}</div></div>
          ${hasDemo ? '<button class="btn ghost sm" data-act="clear-demo">Limpar dados de exemplo</button>' : ''}</div>
        ${H.length ? `<div class="tbl-wrap"><table class="htable">
          <thead><tr><th>Tarefa</th><th>Concluída</th><th class="num">Duração</th><th class="num">Itens</th><th>Ocorrências</th><th></th></tr></thead>
          <tbody>${rows}</tbody></table></div>` : '<p class="muted" style="margin:18px 0 4px">Nenhuma tarefa concluída neste período.</p>'}
      </div>
    </div>`;
}

function spark(d, color, avg){
  const w = 150, h = 30, n = d.length, gap = 3, bw = Math.max(4, (w - gap*(n-1)) / Math.max(n, 1));
  const max = Math.max(...d, avg) * 1.05;
  const bars = d.map((v,i) => { const bh = Math.max(2, v/max*h); return `<rect x="${(i*(bw+gap)).toFixed(1)}" y="${(h-bh).toFixed(1)}" width="${bw.toFixed(1)}" height="${bh.toFixed(1)}" rx="1.5" fill="${color}" opacity="${0.45 + 0.55*(i+1)/n}"><title>${fmtDur(v)}</title></rect>`; }).join('');
  const ay = (h - avg/max*h).toFixed(1);
  return `<svg width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" style="display:block">${bars}<line x1="0" x2="${w}" y1="${ay}" y2="${ay}" stroke="#240d16" stroke-width="1" stroke-dasharray="3 3" opacity=".55"/></svg>`;
}

/* ----- Checklists padrão ----- */
function viewPadroes(){
  return `<div style="margin:22px 0 16px"><h3 class="sec-title">Checklist padrão de cada tipo</h3><div class="sec-sub">Mudanças aqui valem para as próximas tarefas abertas. As tarefas em andamento não mudam.</div></div>
  <div class="tpl-grid">${TYPES.map(T => {
    const items = S.templates[T.id];
    const secs = [...new Set(items.map(i => i.sec))];
    return `<div class="card tpl">
      <div class="tpl-h">${typeIcon(T.id)}<div><b>${T.name}</b><span>${items.length} itens · média ${fmtDur(typeAvg(T.id))}</span></div></div>
      ${secs.map(s => { const inSec = items.filter(i => i.sec === s); return `<div class="tpl-sec">${esc(s)}</div>${inSec.map((i, k) =>
        tplEdit && tplEdit.type === T.id && tplEdit.id === i.id ? tplEditForm(T.id, i, secs) : `<div class="tpl-item">
          <span class="b"></span><span class="t" data-act="tpl-edit" data-type="${T.id}" data-item="${i.id}" title="Editar item">${esc(i.text)}</span>
          <span class="ta">
            <button class="x" data-act="tpl-move" data-dir="-1" data-type="${T.id}" data-item="${i.id}" title="Mover para cima" ${k === 0 ? 'disabled' : ''}>${svg(UI.up,13,2.5)}</button>
            <button class="x" data-act="tpl-move" data-dir="1" data-type="${T.id}" data-item="${i.id}" title="Mover para baixo" ${k === inSec.length - 1 ? 'disabled' : ''}>${svg(UI.down,13,2.5)}</button>
            <button class="x" data-act="tpl-edit" data-type="${T.id}" data-item="${i.id}" title="Editar item">${svg(UI.pencil,12,2.2)}</button>
            <button class="x del" data-act="tpl-del" data-type="${T.id}" data-item="${i.id}" title="Remover item">${svg(UI.x,12,2.5)}</button>
          </span></div>`).join('')}`; }).join('')}
      <div class="tpl-add">
        <input id="add-${T.id}" placeholder="Novo item do checklist" data-addfor="${T.id}">
        <select id="sec-${T.id}">${secs.map(s => `<option>${esc(s)}</option>`).join('')}</select>
        <button class="btn sm" data-act="tpl-add" data-type="${T.id}">Adicionar</button>
      </div>
      <div class="tpl-foot"><span></span><button class="linkbtn" data-act="tpl-reset" data-type="${T.id}">Restaurar padrão</button></div>
    </div>`;
  }).join('')}</div>`;
}

let tplEdit = null; /* {type, id} do item do checklist padrão em edição */
function tplEditForm(type, it, secs){
  return `<div class="tpl-edit">
    <input class="te-in" id="te-text" value="${esc(it.text)}" placeholder="Texto do item" autocomplete="off">
    <select class="te-in" id="te-sec">${secs.map(s => `<option value="${esc(s)}" ${s === it.sec ? 'selected' : ''}>${esc(s)}</option>`).join('')}<option value="__new">+ Nova seção…</option></select>
    <input class="te-in" id="te-newsec" placeholder="Nome da nova seção" autocomplete="off" hidden>
    <div class="te-row"><button class="btn ghost sm" data-act="tpl-cancel">Cancelar</button><button class="btn sm" data-act="tpl-save">Salvar</button></div>
  </div>`;
}
function saveTplEdit(){
  if(!tplEdit) return;
  const list = S.templates[tplEdit.type], it = list.find(i => i.id === tplEdit.id);
  if(!it){ tplEdit = null; render(); return; }
  const text = document.getElementById('te-text').value.trim();
  if(!text){ toast('O item não pode ficar vazio.'); document.getElementById('te-text').focus(); return; }
  const selSec = document.getElementById('te-sec').value;
  const sec = selSec === '__new' ? document.getElementById('te-newsec').value.trim() : selSec;
  if(!sec){ toast('Dê um nome para a nova seção.'); document.getElementById('te-newsec').focus(); return; }
  it.text = text;
  if(sec !== it.sec){
    list.splice(list.indexOf(it), 1);
    let at = list.length; list.forEach((i, k) => { if(i.sec === sec) at = k + 1; });
    it.sec = sec; list.splice(at, 0, it);
  }
  tplEdit = null; save(); render(); toast('Item atualizado');
}
function moveTplItem(type, id, dir){
  const list = S.templates[type], k = list.findIndex(i => i.id === id); if(k < 0) return;
  let j = k + dir;
  while(j >= 0 && j < list.length && list[j].sec !== list[k].sec) j += dir;
  if(j < 0 || j >= list.length) return;
  [list[k], list[j]] = [list[j], list[k]];
}
function focusTplEdit(){ const el = document.getElementById('te-text'); if(el){ el.focus(); el.setSelectionRange(el.value.length, el.value.length); } }

/* ----- Modal nova tarefa ----- */
let modalType = null;
function openNew(){
  modalType = null; modalKind = 'nova';
  document.getElementById('modal').innerHTML = `
    <div class="mh"><h3>Nova tarefa</h3><button class="iconbtn" data-act="close" title="Fechar">${svg(UI.x,16)}</button></div>
    <div class="lbl">1 · Tipo de tarefa</div>
    <div class="typegrid">${TYPES.map(T => `<button class="tcard" data-act="pick" data-type="${T.id}">
        ${typeIcon(T.id)}<b>${T.name}</b><span>${S.templates[T.id].length} itens · média ${fmtDur(typeAvg(T.id))}</span></button>`).join('')}</div>
    <div class="lbl">2 · Nome da tarefa</div>
    <div class="fields">
      <label class="full"><input id="f-name" placeholder="Ex.: Cliente · Nome da campanha" autocomplete="off"></label>
    </div>
    <label class="chkline"><input type="checkbox" id="f-start" checked> Iniciar o cronômetro agora</label>
    <div class="mf"><span class="err" id="f-err"></span><div class="r"><button class="btn ghost" data-act="close">Cancelar</button><button class="btn" data-act="create">Abrir checklist</button></div></div>`;
  document.getElementById('overlay').classList.add('show');
}
function closeModal(){
  document.getElementById('overlay').classList.remove('show'); modalKind = null;
  if(SYNC.pendingRender){ SYNC.pendingRender = false; render(); }
}

function createTask(){
  const name = document.getElementById('f-name').value.trim();
  const err = document.getElementById('f-err');
  if(!modalType){ err.textContent = 'Escolha o tipo de tarefa.'; return; }
  if(!name){ err.textContent = 'Dê um nome para a tarefa.'; document.getElementById('f-name').focus(); return; }
  const t = newTask(modalType, name);
  if(document.getElementById('f-start').checked) t.run = Date.now();
  S.open.unshift(t); S.sel = t.id; S.view = 'andamento';
  save(); closeModal(); render();
  toast(`Checklist de ${TYPE[t.type].name.toLowerCase()} aberto${t.run ? ' · cronômetro rodando' : ''}`);
}

/* =========================================================
   Ações
   ========================================================= */
function findTask(id){ return S.open.find(t => t.id === id); }
function toggleTimer(t){
  if(t.run){ t.acc += Date.now() - t.run; t.run = null; }
  else t.run = Date.now();
}
/* Suspender: pausa o cronômetro e conta à parte o tempo esperando validação */
function suspend(t){
  t.wasRun = !!t.run;
  if(t.run) toggleTimer(t);
  t.susp = Date.now();
}
function resume(t, startTimer){
  if(!t.susp) return;
  t.waitAcc = waited(t); t.susp = null;
  if(startTimer && !t.run) t.run = Date.now();
}
function conclude(t){
  const pending = t.items.filter(i => i.st === 'todo');
  if(pending.length){
    toast(`Faltam ${pending.length} ite${pending.length===1?'m':'ns'}. Marque como feito, N/A ou reporte.`);
    const cl = document.getElementById('checklist');
    cl.classList.remove('flash'); void cl.offsetWidth; cl.classList.add('flash');
    cl.querySelector('.item.st-todo')?.scrollIntoView({behavior:'smooth', block:'center'});
    return;
  }
  const noNote = t.items.find(i => i.st === 'issue' && !i.note.trim());
  if(noNote){
    toast('Descreva a ocorrência reportada antes de concluir.');
    const ta = document.querySelector(`[data-note="${noNote.id}"]`); ta?.focus(); ta?.scrollIntoView({behavior:'smooth', block:'center'});
    return;
  }
  resume(t, false);
  if(t.run) toggleTimer(t);
  const dur = t.acc;
  S.history.push({id:t.id, type:t.type, name:t.name, client:t.client, link:t.link, start:t.created, end:Date.now(), dur,
    total:t.items.length, done:t.items.filter(i => i.st==='done').length, na:t.items.filter(i => i.st==='na').length,
    issues:t.items.filter(i => i.st==='issue').map(i => ({text:i.text, note:i.note})), demo:!!t.demo,
    comment:(t.comment || '').trim(), wait:t.waitAcc || 0, waitReason:(t.wait || '').trim()});
  S.open = S.open.filter(x => x.id !== t.id);
  S.sel = S.open[0]?.id || null;
  save(); render();
  toast(dur ? `Concluída em ${fmtDur(dur)} — salva no histórico` : 'Concluída (sem cronômetro) — salva no histórico');
}

let pendingDiscard = null, pendingHistDel = null;
document.addEventListener('click', e => {
  if(e.target.id === 'overlay'){ closeModal(); return; }
  const b = e.target.closest('[data-act]'); if(!b) return;
  if(e.target.closest('textarea')) return;
  const act = b.dataset.act, t = b.dataset.id ? findTask(b.dataset.id) : null;
  const it = t && b.dataset.item ? t.items.find(i => i.id === b.dataset.item) : null;
  switch(act){
    case 'new': openNew(); setTimeout(() => {}, 0); return;
    case 'close': closeModal(); return;
    case 'pick':
      modalType = b.dataset.type;
      document.querySelectorAll('.tcard').forEach(c => c.classList.toggle('on', c === b));
      document.getElementById('f-err').textContent = '';
      document.getElementById('f-name').focus();
      return;
    case 'create': createTask(); return;
    case 'view': S.view = b.dataset.v; tplEdit = null; break;
    case 'period': S.period = +b.dataset.v; break;
    case 'sel': S.sel = b.dataset.id; break;
    case 'play':
      if(!t) return;
      if(t.susp){ resume(t, true); toast('Tarefa retomada · cronômetro rodando'); }
      else toggleTimer(t);
      break;
    case 'suspend':
      if(!t) return;
      suspend(t); save(); render();
      document.querySelector(`[data-wait-reason="${t.id}"]`)?.focus();
      toast('Tarefa suspensa · cronômetro pausado até você retomar');
      return;
    case 'resume':
      if(!t) return;
      resume(t, t.wasRun);
      toast(t.run ? 'Tarefa retomada · cronômetro rodando' : 'Tarefa retomada');
      break;
    case 'toggle': if(it) it.st = it.st === 'done' ? 'todo' : 'done'; break;
    case 'na': if(it) it.st = it.st === 'na' ? 'todo' : 'na'; break;
    case 'issue':
      if(it){ it.st = it.st === 'issue' ? 'todo' : 'issue'; save(); render();
        if(it.st === 'issue') document.querySelector(`[data-note="${it.id}"]`)?.focus(); }
      return;
    case 'conclude': if(t) conclude(t); return;
    case 'hist-del': {
      const key = b.dataset.h + '|' + b.dataset.end;
      if(pendingHistDel !== key){
        pendingHistDel = key;
        document.querySelectorAll('[data-act="hist-del"].confirm').forEach(x => x.classList.remove('confirm'));
        b.classList.add('confirm');
        toast('Clique de novo na lixeira para excluir este registro do histórico.');
        setTimeout(() => { if(pendingHistDel === key){ pendingHistDel = null; b.classList.remove('confirm'); } }, 3500);
        return;
      }
      pendingHistDel = null;
      S.history = S.history.filter(h => !(String(h.id) === b.dataset.h && String(h.end) === b.dataset.end));
      toast('Registro excluído do histórico.'); break;
    }
    case 'discard':
      if(!t) return;
      if(pendingDiscard !== t.id){ pendingDiscard = t.id; toast('Clique de novo na lixeira para descartar (não entra no histórico).'); setTimeout(() => pendingDiscard = null, 3500); return; }
      S.open = S.open.filter(x => x.id !== t.id); S.sel = S.open[0]?.id || null; pendingDiscard = null;
      toast('Tarefa descartada.'); break;
    case 'pw-open': askPassword(); return;
    case 'pw-ok': submitPassword(); return;
    case 'tpl-edit': tplEdit = {type:b.dataset.type, id:b.dataset.item}; render(); focusTplEdit(); return;
    case 'tpl-cancel': tplEdit = null; break;
    case 'tpl-save': saveTplEdit(); return;
    case 'tpl-move': moveTplItem(b.dataset.type, b.dataset.item, +b.dataset.dir); break;
    case 'tpl-del': S.templates[b.dataset.type] = S.templates[b.dataset.type].filter(i => i.id !== b.dataset.item); break;
    case 'tpl-add': addTplItem(b.dataset.type); return;
    case 'tpl-reset': tplEdit = null; S.templates[b.dataset.type] = defaultTemplate(b.dataset.type); toast(`${TYPE[b.dataset.type].name}: checklist padrão restaurado`); break;
    case 'clear-demo':
      S.history = S.history.filter(h => !h.demo); S.open = S.open.filter(t => !t.demo); S.sel = S.open[0]?.id || null;
      toast('Dados de exemplo removidos.'); break;
    default: return;
  }
  save(); render();
});

function addTplItem(type){
  const inp = document.getElementById('add-' + type), sec = document.getElementById('sec-' + type).value;
  const text = inp.value.trim(); if(!text){ inp.focus(); return; }
  const list = S.templates[type];
  let idx = -1; list.forEach((i, k) => { if(i.sec === sec) idx = k; });
  list.splice(idx + 1, 0, {id:uid(), sec, text});
  save(); render();
  document.getElementById('add-' + type)?.focus();
}

document.addEventListener('input', e => {
  const d = e.target.dataset || {};
  if(d.comment){ const t = findTask(d.comment); if(t){ t.comment = e.target.value; save(); } return; }
  if(d.waitReason){ const t = findTask(d.waitReason); if(t){ t.wait = e.target.value; save(); } return; }
  const n = d.note; if(!n) return;
  const t = findTask(d.id); const it = t?.items.find(i => i.id === n);
  if(it){ it.note = e.target.value; save(); }
});
document.addEventListener('change', e => {
  if(e.target.id !== 'te-sec') return;
  const n = document.getElementById('te-newsec'); n.hidden = e.target.value !== '__new';
  if(!n.hidden) n.focus();
});
document.addEventListener('keydown', e => {
  if(e.key === 'Escape'){ closeModal(); if(tplEdit){ tplEdit = null; render(); } }
  if(e.key === 'Enter' && (e.target.id === 'te-text' || e.target.id === 'te-newsec')){ e.preventDefault(); saveTplEdit(); return; }
  if(e.key === 'Enter' && document.getElementById('overlay').classList.contains('show') && e.target.tagName === 'INPUT'){ e.preventDefault(); modalKind === 'senha' ? submitPassword() : createTask(); }
  if(e.key === 'Enter' && e.target.dataset?.addfor){ e.preventDefault(); addTplItem(e.target.dataset.addfor); }
});

/* Cronômetros: atualiza só os números, sem redesenhar a tela */
setInterval(() => {
  document.querySelectorAll('[data-timer]').forEach(el => { const t = findTask(el.dataset.timer); if(t) el.textContent = fmtClock(elapsed(t)); });
  document.querySelectorAll('[data-vs]').forEach(el => { const t = findTask(el.dataset.vs); if(t){ const v = vsInfo(t); el.textContent = v.txt; el.className = 's ' + v.cls; } });
  document.querySelectorAll('[data-wait]').forEach(el => { const t = findTask(el.dataset.wait); if(t?.susp) el.textContent = waitTxt(t); });
}, 1000);

render();
pull();
