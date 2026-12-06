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
├── package.json
└── vercel.json
```

## Publicar na Vercel

1. Na Vercel, clique em **Add New… → Project** e importe o repositório `checklists-trafego`.
2. Em **Framework Preset**, deixe **Other**. Não precisa de build command nem de mudar o Root Directory.
3. Clique em **Deploy**.

A cada push na branch `main`, a Vercel publica a nova versão sozinha.

## Onde os dados ficam salvos

Tudo fica salvo **no navegador** (localStorage), na chave `checklists-trafego-v3`. Cada navegador ou aparelho tem os seus próprios checklists e histórico. Limpar os dados do site no navegador apaga tudo.

## Rodar no computador

```bash
npm run dev
```
