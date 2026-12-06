# Checklists de tráfego

Checklists para as tarefas de tráfego pago (subir criativo, subir campanha, otimização diária, teste de página, teste de público e distribuição de conteúdo), com cronômetro por tarefa e histórico de tempos.

- **Em andamento:** cada tarefa aberta tem o seu checklist e o seu cronômetro. Cada item pode ser marcado como feito, N/A ou reportado. Um item reportado pede uma descrição do que aconteceu. A tarefa só é concluída quando todos os itens estiverem resolvidos.
  - **Comentários (opcional):** campo livre logo abaixo do painel da tarefa, antes do checklist. O comentário aparece junto da tarefa no histórico.
  - **Suspender:** para tarefas que estão esperando uma validação. O cronômetro pausa, a tarefa ganha a etiqueta "Suspensa" e dá para anotar o que está sendo aguardado. O tempo suspensa é contado à parte e aparece no histórico ("+ 25 min suspensa"), sem entrar na duração da tarefa. **Retomar tarefa** volta ao ponto em que estava.
- **Histórico:** tarefas concluídas, tempo médio por tipo, tendência (mais rápido ou mais lento) e ocorrências reportadas, em 30 dias, 90 dias ou todo o período. A lixeira no fim de cada linha exclui um registro (é preciso clicar duas vezes para confirmar). A exclusão não tem como ser desfeita.
- **Checklists padrão:** dá para adicionar, remover, editar o texto, mudar de seção (ou criar uma seção nova) e mudar a ordem dos itens dentro de cada seção (setas ↑ ↓). Clicar no texto do item também abre a edição. As mudanças valem para as próximas tarefas abertas.

Não tem build: é HTML, CSS e JavaScript puro.

```
├── public/
│   ├── index.html
│   ├── styles.css
│   └── app.js
├── api/estado.js   ← sincronização opcional (Postgres)
├── package.json
└── vercel.json
```

## Publicar na Vercel

1. Na Vercel, clique em **Add New… → Project** e importe o repositório `checklists-trafego`.
2. Em **Framework Preset**, deixe **Other**. Não precisa de build command nem de mudar o Root Directory.
3. Clique em **Deploy**.

A cada push na branch `main`, a Vercel publica a nova versão sozinha.

## Onde os dados ficam salvos

### Sem configurar nada
Tudo fica salvo **no navegador** (localStorage). Cada navegador ou aparelho tem os seus próprios checklists e histórico.

### Com sincronização (para ver tudo igual em qualquer navegador)
Tarefas abertas, histórico e checklists padrão ficam num banco Postgres. Dá para usar o **mesmo banco Supabase do registro-de-tempo**: o site cria sozinho uma tabela própria, `checklists_estado`, sem tocar nas outras.

1. No projeto `checklists-trafego` na Vercel, abra **Settings → Environment Variables** e adicione:
   - `DATABASE_URL`: a connection string do Postgres (a mesma do registro-de-tempo serve).
   - `SENHA_ACESSO` *(opcional)*: uma senha. Com ela, ver e salvar os dados pedem a senha (uma vez em cada aparelho). Sem ela, tudo sincroniza sozinho, mas **qualquer pessoa com o endereço do site vê e altera as tarefas e o histórico**, inclusive nomes de clientes.
2. Faça um novo deploy (**Deployments → ⋯ → Redeploy**).
3. Abra o site. O selo ao lado do título mostra **Sincronizado**.

Como funciona:
- O selo no topo mostra **Sincronizado**, **Salvando…** ou **Sem conexão · salvo neste navegador**. Sem internet, tudo continua funcionando e é enviado quando a conexão voltar.
- O site continua salvando no navegador e envia para o banco em segundo plano. A cada 15 segundos, e sempre que a aba volta a ficar visível, ele busca o que mudou nos outros aparelhos.
- Quando dois navegadores têm dados diferentes, eles são **juntados, não sobrescritos**: as tarefas concluídas dos dois entram no histórico, uma tarefa aberta fica com a versão alterada por último, e o que foi excluído ou descartado num navegador não volta pelo outro.
- No primeiro acesso de cada navegador, o que já estava salvo nele é juntado com o que está no banco.

## Rodar no computador

```bash
npm run dev
```

Esse comando abre só o site, salvando no navegador. Para testar também a sincronização, rode `npx vercel dev` com `DATABASE_URL` (e, se quiser, `SENHA_ACESSO`) num arquivo `.env`.
