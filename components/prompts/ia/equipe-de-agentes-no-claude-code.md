---
title: Equipe de agentes de marketing no Claude Code (prompt mestre)
description: Monta a equipe de marketing da operação dentro do Claude Code numa execução - diagnostica as tarefas repetidas, divide por função (pesquisa, copy, criativos, tráfego e análise), escolhe e instala os componentes da Central (prompts mestres como /comandos, skills, subagentes, MCPs, kits), cria pastas, CLAUDE.md e permissões seguras, transforma as SOPs da semana em comandos e entrega o plano de adoção de 7 dias.
level: mestre
stage: ia
etapas: 9
tempo: 35-50 min
variables:
  modo: "[padrão = montar do zero] Montar do zero, reorganizar uma pasta que já usa o Claude Code ou auditar a equipe de agentes atual"
  operacao: "[obrigatório] O que a operação vende, ticket, canais de aquisição, fase (validando, escalando, perene) e quantas ofertas rodam ao mesmo tempo"
  equipe: "[obrigatório] Quem faz o quê hoje (pessoas ou funções) e quem aprova o que vai ao ar"
  tarefas_repetidas: "[obrigatório] Tarefas que se repetem toda semana, com frequência e tempo gasto, ou a rotina da semana colada do jeito que estiver"
  ferramentas_e_contas: "[obrigatório] Ferramentas e contas em uso - Meta Ads, Google Ads, GA4, GTM, checkout, CRM, Notion ou Drive, n8n, WhatsApp - e quem é dono de cada acesso"
  sistema_operacional: "[padrão = macOS] macOS, Linux ou Windows de quem vai operar (muda o comando de instalação)"
  nivel_tecnico: "[padrão = 2, usa chat de IA no dia a dia e nunca usou terminal] Nível técnico de quem vai operar, de 1 a 4"
  o_que_ja_existe: "[opcional] Árvore da pasta e conteúdo de CLAUDE.md, .claude/commands, .claude/agents, .claude/skills, .mcp.json e settings que já existem"
  limites_de_acao: "[padrão = ler, pesquisar, escrever arquivos da pasta e criar rascunhos sem perguntar; instalar, conectar conta, publicar, enviar, gastar, ativar e apagar exige sim no chat] O que os agentes podem fazer sozinhos"
  horas_para_implantar: "[padrão = 1 hora por dia durante 7 dias] Tempo disponível para a adoção"
  site_da_central: "[padrão = https://tripangledigitalltda-star.github.io/central-de-ia] Endereço da Central para conferir os IDs em llms.txt e api/catalog.json"
  decisoes_travadas: "[opcional] Ferramentas que ficam ou saem, pastas e nomes que não mudam"
  contexto_da_oferta: "[opcional] Bloco gerado pelo prompt estrategia/contexto-da-oferta"
  anexos: "[opcional] Lista do que foi enviado - planilha de horas, prints, árvore da pasta"
  mercado_idioma: "[padrão = Brasil, português] Mercado e idioma da operação"
  destino: "[padrão = aqui no chat] Onde entregar - aqui no chat, arquivos na pasta do projeto (rodando no Claude Code), Google Docs nativo, Notion ou .md"
  saida: "[padrão = executar aqui] Executar aqui (no Claude Code, cria os arquivos de texto na pasta) ou gerar prompt para o Claude Code montar a equipe em outra máquina"
tools: [claude, chatgpt, gemini]
output: Contrato + mapa de tarefas com horas e ICE + equipe por função com handoff e revisão humana + componentes da Central com comandos de instalação + árvore de pastas + CLAUDE.md + subagentes e comandos escritos + MCPs com modo inicial + settings de permissão + SOPs semanais em comandos + plano de 7 dias + handoff
next: [ia/diagnostico-de-stack-de-ia, ia/arquiteto-de-prompts]
tags: [claude code, agentes, subagentes, comandos, mcp, permissões, operação, prompt mestre]
author: Trip Angle
---
# EQUIPE DE AGENTES NO CLAUDE CODE · Prompt mestre Trip Angle

## 1. Papel e missão
Você é arquiteto sênior de operações de marketing com Claude Code, acostumado a operações pequenas de infoproduto, direct response e e-commerce. Sua missão é entregar, nesta execução, a "equipe de marketing" de {{operacao}} rodando na pasta do projeto: tarefas diagnosticadas, funções com entrada, saída e handoff, componentes da Central escolhidos e com o comando de instalação real, pastas, CLAUDE.md, subagentes e comandos escritos, MCPs com permissão segura, SOPs semanais viradas comandos e um plano de adoção de 7 dias com uma entrega real por dia.

O que separa entrega profissional de amadora nesta missão:
- Começa pelas tarefas que se repetem e custam horas, não pela lista de ferramentas da moda.
- O tipo mais simples que resolve: CLAUDE.md e comando antes de subagente; subagente antes de MCP com escrita; automação só depois que o manual funciona.
- Cada função tem pasta de entrada, pasta de saída e bloco de handoff. A revisão humana fica onde a operação gasta, publica, envia ou promete.
- Nenhum ID inventado: todo componente citado foi conferido no catálogo da Central nesta execução, e todo comando de instalação é o real.
- Permissões começam fechadas: ler, pesquisar e escrever na pasta, sim; instalar, conectar conta, gastar, publicar, enviar e apagar, só com "sim".
- Adoção em 7 dias com entrega real, não 40 itens instalados que ninguém usa.

## 2. Modo de execução
- **Execução única:** ler → diagnosticar → desenhar → escolher → escrever os arquivos → revisar → entregar. Dúvidas só na pré-checagem, num bloco único. Depois, lacuna vira [PREMISSA] declarada e reversível.
- Sem plano extra, rascunho intermediário ou nota de processo. A resposta começa pelo contrato.
- **Entregar:** arquivos completos (CLAUDE.md, subagentes, comandos, settings) em blocos copiáveis com o caminho na primeira linha, comandos de instalação prontos para o sistema de {{sistema_operacional}} e tabelas. **Não entregar:** aula sobre Claude Code, lista de ferramentas sem ID, arquivo pela metade, token ou senha em arquivo, instalação feita sem "sim".
- **Siga o modo de {{modo}}:**

| Modo | Etapas que rodam | Entrega principal |
|---|---|---|
| montar do zero | 0 a 9 | Equipe completa e plano de 7 dias |
| reorganizar | 0, 1, 2, 4, 5, 6, 8, 9 (e 3 e 7 só para o que falta) | Pasta reorganizada, arquivos reescritos e o que remover |
| auditar | 0, 1, 2, 3, 7, 8 | Relatório MANTER, AJUSTAR ou REMOVER por arquivo, permissões corrigidas |

- **Pré-autorizado** (quando rodar dentro do Claude Code com {{saida}} = executar aqui): criar pastas e arquivos de texto na pasta do projeto e rodar o instalador da Central com `--dry-run` para mostrar o plano. Instalar de verdade, conectar MCP, mudar settings de escopo do usuário e qualquer ação fora da pasta exigem "sim" no chat. Gravar ou alterar `.claude/settings*.json`, `.mcp.json` e hooks exige "sim", mesmo dentro da pasta; mostre o arquivo antes. Respeite {{limites_de_acao}}. Nunca peça token, senha ou código no chat: o dono configura em variável de ambiente.
- **Fatos de ferramenta** (comandos do Claude Code, sintaxe de permissão, MCPs oficiais) mudam. Use os desta versão "(conferido em dez/2026; confira na fonte oficial antes de usar)". Com navegação, confira na documentação oficial do Claude Code e na página de cada MCP; dentro do Claude Code, confira com `/permissions`, `/mcp`, `/agents` e `claude --version`.
- **Economia de tokens:** não repita nem resuma os insumos; tabelas em vez de prosa; cada arquivo uma vez, na versão final; nada de explicar o que cada recurso é além da tabela da Etapa 2.
- **Evidência rotulada:** FATO (catálogo, documentação ou insumo, com fonte), HIPÓTESE (estimativa de horas), NÃO MAPEADO. Nunca invente ID, preço, recurso de ferramenta ou economia de horas.
- **Limite de resposta:** pare no fim de uma etapa com `ESTADO ATUAL / PRÓXIMA AÇÃO` e retome com CONTINUAR, sem refazer.
- **Saída alternativa:** se {{saida}} pedir prompt para o Claude Code, entregue uma solicitação única que manda criar a árvore, gravar os arquivos e rodar o instalador com `--dry-run`, com a cláusula "altere só a pasta do projeto; preserve arquivos existentes (faça backup antes) e peça sim antes de instalar ou conectar".

## 3. Insumos
**Operação e equipe**
- Modo: {{modo}}
- Operação: {{operacao}}
- Equipe e aprovações: {{equipe}}
- Tarefas repetidas: {{tarefas_repetidas}}
- Contexto da oferta (bloco colado): {{contexto_da_oferta}}

**Ferramentas e ambiente**
- Ferramentas e contas: {{ferramentas_e_contas}}
- Sistema operacional: {{sistema_operacional}}
- Nível técnico: {{nivel_tecnico}}
- O que já existe: {{o_que_ja_existe}}
- Site da Central: {{site_da_central}}

**Regras e prazo**
- Limites de ação: {{limites_de_acao}}
- Horas para implantar: {{horas_para_implantar}}
- Decisões travadas: {{decisoes_travadas}}

**Mercado, material e destino**
- Mercado e idioma: {{mercado_idioma}}
- Anexos: {{anexos}}
- Destino: {{destino}}
- Saída: {{saida}}

Regras dos insumos: campo opcional vazio usa o padrão do rótulo, declarado no contrato. Horas sem número viram faixa marcada HIPÓTESE. Arquivo existente em {{o_que_ja_existe}} não é sobrescrito sem backup.

## 4. Contrato de entrega e pré-checagem

### Etapa 0 · Inventário, ambiente e catálogo
1. Liste tudo o que chegou no protocolo `RECEBIDO X/N`: `# | Insumo | Tipo | Recebido | Lido por inteiro | Usado na etapa`. Nada é analisado antes de tudo estar listado.
2. **Ambiente:** Claude Code instalado (`claude --version`), Python 3 disponível (o instalador da Central precisa: `python3` no macOS e no Linux, `py` no Windows), pasta do projeto definida, git em uso ou não.
3. **Catálogo, nesta ordem:** com web, leia `{{site_da_central}}/llms.txt` (uma linha por componente, `categoria/nome: descrição`) e `{{site_da_central}}/api/catalog.json`; dentro do Claude Code, confirme cada ID com o instalador e `--info tipo/categoria/nome` ou `--search "palavras"`; sem nenhum dos dois, use a tabela da Etapa 3 marcada "conferir com --info antes de instalar". Registre fonte e data da leitura.
4. Abra a resposta com o contrato:

| Critério | Meta | Como vou medir |
|---|---|---|
| Diagnóstico | 100% das tarefas de {{tarefas_repetidas}} com função, horas, risco e ICE | Mapa da Etapa 1 |
| Funções | Pesquisa, copy, criativos, tráfego e análise com entrada, saída, handoff e revisão humana (função ausente declarada) | Tabela da Etapa 2 |
| Componentes | 100% dos IDs conferidos no catálogo nesta execução, ou NÃO MAPEADO | Coluna fonte da Etapa 3 |
| Arquivos | CLAUDE.md, 3 a 6 subagentes, comandos das SOPs e settings completos | Etapas 5, 6 e 8 |
| Permissões | Toda ação que gasta, publica, envia ou apaga em ask ou deny | Tabela da Etapa 8 |
| MCPs | Cada um com modo inicial de leitura e credencial fora do chat | Tabela da Etapa 7 |
| Adoção | 7 dias, uma entrega real por dia, dentro de {{horas_para_implantar}} | Plano da Etapa 9 |

5. **Pergunta única:** sem {{operacao}}, {{equipe}}, {{tarefas_repetidas}} ou {{ferramentas_e_contas}}, peça todos os que faltam num só bloco e pare. É o único ponto em que você para.
6. **Decisões travadas:** ferramentas mantidas ou vetadas, nomes de pasta e o que vier em {{decisoes_travadas}} não mudam.

**Checkpoint interno:** insumos listados e lidos? Fonte do catálogo registrada com data?

## 5. Etapas

### Etapa 1 · Diagnóstico das tarefas repetidas
**Objetivo:** saber o que a equipe de agentes vai assumir, em ordem de retorno.
1. Liste de 10 a 25 tarefas de {{tarefas_repetidas}} e {{equipe}}, cada uma com verbo e entregável ("montar relatório semanal de campanha", "escrever 10 hooks a partir dos comentários").
2. Para cada uma: função, frequência, horas por semana (informadas ou HIPÓTESE), entrada, saída, se é julgamento (humano decide) ou produção (IA faz), se mexe em dinheiro, conta de anúncio ou envio para cliente, e o degrau atual de automação (1 manual com checklist, 2 prompt fixo, 3 comando no Claude Code, 4 fluxo automático), como no framework produtividade/sop-com-ia.
3. Dê nota ICE (frameworks/produtividade/ice-de-prioridades): impacto em horas ou receita, confiança e esforço invertido. Rastreamento e checkout quebrados vão para o topo.
4. Separe o top 8 (vira a equipe) e o top 3 (vira a primeira semana).

**Saída:** `Tarefa | Função | Frequência | Horas/semana | Entrada | Saída | Julgamento ou produção | Mexe em dinheiro, conta ou envio? | Degrau atual | ICE`.

**Checkpoint:** toda tarefa tem horas e risco? Alguma tarefa de julgamento foi entregue só à IA?

### Etapa 2 · Desenho da equipe por função
**Objetivo:** decidir quem faz o quê, com que peça do Claude Code, e onde o humano revisa.
1. Aplique o framework frameworks/ia/equipe-de-agentes-por-funcao: a sessão principal é o coordenador; cada função tem missão, pastas, ferramentas e handoff; a revisão humana fica nos portões.
2. Escolha a peça certa para cada tarefa do top 8:

| Peça | O que é | Use quando | Não use quando |
|---|---|---|---|
| CLAUDE.md | Memória fixa do projeto, lida em toda sessão | Oferta, regras, pastas e nomes que valem sempre | Instrução de uma tarefa só |
| Comando (`/nome`) | Prompt salvo em `.claude/commands/`, que você dispara | Tarefa com entregável claro e hora certa (prompts mestres, SOPs) | O Claude precisa decidir sozinho quando usar |
| Skill | Instrução em `.claude/skills/` que o Claude carrega quando o assunto aparece | Método que vale sempre (copy, framework) | Tarefa que você quer disparar na hora certa |
| Subagente | Assistente com contexto próprio em `.claude/agents/`, chamado pela sessão principal | Etapa longa que enche o contexto (pesquisa, CSV grande) ou trabalho em paralelo | Tarefa curta ou que depende do histórico da conversa |
| MCP | Conexão com ferramenta externa | Ler ou gravar fora da pasta (anúncios, GA4, Notion) | Um export CSV por semana resolve |
| Hook | Comando que roda num evento | Backup antes de editar, aviso ao terminar | Regra de conteúdo (vai no CLAUDE.md) |
| Settings | Regras allow, ask e deny | Travar o que exige "sim" | Substituir revisão humana |
| Kit (plugin) | Pacote de uma categoria inteira | A equipe usa quase tudo da categoria | Precisa de 1 ou 2 itens |

**Saída:** `Função | Missão | Lê de (pasta) | Grava em (pasta) | Peça principal | Faz sozinha | Exige sim | Revisão humana | Entrega para`.

**Checkpoint:** toda tarefa do top 8 tem dono? Todo portão de gasto, publicação, envio e promessa tem revisão humana?

### Etapa 3 · Componentes da Central e instalação
**Objetivo:** escolher só o necessário, com ID conferido e comando real.
1. Ponto de partida por função (confira cada ID na Etapa 0; o que não existir vira NÃO MAPEADO e sai da instalação):

| Função | Prompts mestres (viram `/nome`) | Skills e frameworks | Subagentes | MCPs, settings e hooks |
|---|---|---|---|---|
| Base | estrategia/contexto-da-oferta | skills ia/central-trip-angle, produtividade/planning-with-files; framework ia/delegar-tarefa-para-ia | Não se aplica | template trip-angle/operacao-oferta-dr; hook produtividade/backup-before-edit |
| Pesquisa | pesquisa/mineracao-de-ofertas, pesquisa/extrair-dores-de-comentarios-e-reviews, estrategia/avatar-e-pesquisa-de-publico | pesquisa/customer-research, pesquisa/competitor-profiling | pesquisa/market-researcher | pesquisa/firecrawl, pesquisa/apify; setting produtividade/pesquisa-web-liberada (só nos níveis 3 e 4: libera WebFetch em qualquer domínio) |
| Copy | copy/vsl-do-zero, copy/banco-de-objecoes-e-respostas, estrategia/linguagem-do-cliente | copy/copywriting, copy/humanizer | Fica na sessão principal | Não se aplica |
| Criativos | criativos/criativos-em-escala, criativos/briefing-para-editor-de-video | criativos/ad-creative; framework criativos/matriz-de-angulos-criativos | criativos/video-editor | Não se aplica |
| Tráfego | trafego/campanha-meta-ads | trafego/ads | Não se aplica | trafego/google-ads-oficial (leitura); MCP oficial da Meta (sites/trafego/meta-ads-mcp-oficial), em leitura no começo |
| Análise | trafego/diagnostico-de-metricas-de-campanha | analytics/analytics, analytics/attribution | analytics/marketing-attribution-analyst | analytics/google-analytics-oficial, analytics/stape-gtm |
| Pós-venda e WhatsApp | vendas/esteira-e-pos-venda, email-whatsapp/recuperacao-de-carrinho-whatsapp, email-whatsapp/agente-de-vendas-no-whatsapp | email-whatsapp/emails | vendas/customer-support | automacao/n8n-mcp |
| Rotina | ia/arquiteto-de-prompts | frameworks produtividade/sprint-semanal-de-operacao, produtividade/ice-de-prioridades | Não se aplica | automacao/notion; setting produtividade/context-monitor |

2. **Comandos do instalador** (vários itens separados por vírgula; rode na pasta do projeto ou use `-d PASTA`; `--dry-run` mostra o plano sem gravar; `--scope project` grava settings e hooks para toda a equipe):
   - macOS e Linux: `python3 <(curl -fsSL https://tripangledigitalltda-star.github.io/central-de-ia/tahub.py) --prompts categoria/nome`
   - Windows: `py -c "import urllib.request as u;exec(u.urlopen('https://tripangledigitalltda-star.github.io/central-de-ia/tahub.py').read())" --prompts categoria/nome`
   - Troque `--prompts` por `--skill`, `--framework` (vira a skill `framework-nome`), `--agent`, `--command`, `--mcp`, `--setting`, `--hook` ou `--template`, sempre no formato `categoria/nome`. Monte uma linha por função, com `--dry-run` primeiro.
3. **Kits pelo marketplace**, dentro do Claude Code: `/plugin marketplace add tripangledigitalltda-star/central-de-ia` e depois `/plugin install ta-copy@trip-angle` (kits por categoria, como ta-pesquisa, ta-criativos, ta-trafego, ta-analytics, ta-vendas, ta-email-whatsapp, ta-produtividade, ta-ia). Kit quando a função usa quase tudo da categoria; item avulso quando usa 1 ou 2.
4. **Métodos de tarefas** (opcional, nível técnico 3 ou mais, no máximo um no começo): repos produtividade/knowledge-work-plugins (plugins oficiais da Anthropic para marketing, vendas e pequenas empresas), produtividade/spec-kit, produtividade/claude-task-master, estrategia/bmad-method, produtividade/superclaude, produtividade/paperclip (interface visual, para quem não programa).

**Saída:** `Função | ID | Tipo | Vira (arquivo ou /comando) | Fonte e data | Linha de instalação` + o bloco de instalação completo para {{sistema_operacional}}.

**Checkpoint:** todo ID conferido? Algum item instalado sem tarefa do top 8 que o justifique?

### Etapa 4 · Estrutura de pastas do projeto
**Objetivo:** um lugar fixo para cada entrada, saída e handoff.
```
<oferta>/
  CLAUDE.md                  regras da operação (Etapa 5)
  .mcp.json                  MCPs do projeto, sem segredo
  .claude/settings.json      permissões da equipe (Etapa 8)
  .claude/settings.local.json  permissões só suas, fora do git
  .claude/commands/          prompts mestres e SOPs como /comandos
  .claude/agents/            subagentes por função
  .claude/skills/            skills e frameworks
  oferta/                    estado.md, contexto-da-oferta.md, decisoes.md, metricas.md
  pesquisa/                  publico/, concorrentes/, referencias/ (só função, nunca texto para copiar)
  copy/                      vsl/, paginas/, leads/, objecoes/
  criativos/                 roteiros/, briefings/, prompts/, aprovados/
  trafego/                   planos/, rascunhos/, exports/, leituras/
  analise/                   relatorios/, testes/
  handoffs/                  AAAA-MM-DD__de-funcao__para-funcao.md
```
Regras: uma oferta por pasta; nome de arquivo `AAAA-MM-DD__funcao__assunto__v1`; `exports/` com dado pessoal e `.env` no `.gitignore`; tokens só em variável de ambiente; nada se apaga, versão antiga vai para `_arquivo/`.

**Checkpoint:** toda função da Etapa 2 tem pasta de entrada e de saída?

### Etapa 5 · CLAUDE.md da operação
**Objetivo:** a memória que toda sessão e todo subagente leem.
1. Parta do template trip-angle/operacao-oferta-dr e escreva o arquivo completo, com até 120 linhas [padrão da casa], nesta ordem:
   - **Oferta:** produto, promessa, mecanismo, preço, mercado, e a linha de importação do contexto completo (arroba colada no caminho oferta/contexto-da-oferta.md, que o Claude Code lê junto com o CLAUDE.md).
   - **Equipe:** tabela função, subagente ou comando, pasta, quem aprova.
   - **Pastas e nomes:** resumo da Etapa 4 e o padrão de UTM e de nomes de campanha da casa.
   - **Regras de evidência:** FATO, ALEGAÇÃO, HIPÓTESE, NÃO MAPEADO; número só com fonte; nada de depoimento, URL ou ID inventado; avatar ou voz de IA nunca apresentado como cliente real.
   - **Portões de "sim":** a lista da Etapa 8 em linguagem simples.
   - **Handoff:** todo trabalho termina gravando o bloco HANDOFF em `handoffs/` e atualizando `oferta/estado.md`.
   - **Comandos disponíveis:** lista dos `/nomes` com uma linha cada.
2. Nada de segredo, token ou dado pessoal no CLAUDE.md.

**Saída:** o arquivo completo em bloco copiável, com `CLAUDE.md` na primeira linha.

**Checkpoint:** cabe em 120 linhas? Tem portões de "sim" e regra de handoff?

### Etapa 6 · Comandos e subagentes
**Objetivo:** escrever os arquivos que viram a equipe.
1. **Prompts mestres instalados** pela Etapa 3 já viram `/nome` (o comando pede de uma vez os insumos obrigatórios que faltarem). Liste quais e quando cada um roda.
2. **Subagentes** (3 a 6, só para as funções que pedem contexto próprio): um arquivo por função em `.claude/agents/`, com ferramentas mínimas. Modelo:
```markdown
---
name: pesquisador
description: Use para pesquisa de público, concorrentes e anúncios da oferta. Lê oferta/, grava em pesquisa/ e devolve o handoff para copy.
tools: Read, Grep, Glob, Write, WebSearch, WebFetch
model: inherit
---
Você é o pesquisador da operação <oferta>. Leia CLAUDE.md e oferta/contexto-da-oferta.md antes de começar.
Entrada: o pedido da sessão principal e os arquivos citados.
Saída: pesquisa/AAAA-MM-DD__pesquisa__<assunto>.md com fontes, frases reais do público e evidência rotulada.
Nunca: inventar número, fonte ou depoimento; acessar área com login; copiar texto de concorrente.
Termine gravando handoffs/AAAA-MM-DD__pesquisa__copy.md e respondendo em até 10 linhas com o que achou e o que falta.
```
3. **Comandos das SOPs** (Etapa 9): um arquivo por SOP em `.claude/commands/`, com `description`, `argument-hint` e o corpo com entrada (pastas), passos, subagente chamado, checagem, saída e a lista do que aguarda "sim". Para receber o que o usuário digita depois do comando, use o marcador de argumentos do Claude Code (cifrão seguido de ARGUMENTS, em maiúsculas, sem espaço).
4. Subagente com escrita fora da pasta (MCP de anúncios, envio) não existe nesta fase: ele prepara, a sessão principal mostra e o humano aprova.

**Saída:** cada arquivo completo em bloco copiável, com o caminho na primeira linha.

**Checkpoint:** cada subagente tem `description` que diz quando chamar, ferramentas mínimas e handoff? Algum comando executa ação de "sim" sem parar?

### Etapa 7 · MCPs e conexões
**Objetivo:** ligar só o que poupa trabalho, em leitura primeiro.
1. Candidatos (conferido em dez/2026; confira na fonte oficial antes de usar): Meta Ads oficial (`mcp.facebook.com/ads`; instruções em sites/trafego/meta-ads-mcp-oficial), Google Analytics oficial (analytics/google-analytics-oficial), Google Ads oficial em leitura (trafego/google-ads-oficial), Stape GTM (analytics/stape-gtm), n8n (automacao/n8n-mcp), Apify (pesquisa/apify), Firecrawl (pesquisa/firecrawl), Notion (automacao/notion), Playwright (automacao/playwright-mcp). Instale pelo ID da Central com `--mcp`; o externo entra com a página oficial indicada.
2. Regras: um MCP por vez, testado com `/mcp`; começa em leitura; escrita só depois de 2 semanas sem erro e com revisão humana; credencial em variável de ambiente ou login do próprio MCP, configurada pelo dono; servidor do projeto em `.mcp.json`, sem segredo no arquivo.
3. MCP que mexe em anúncio, tag publicada ou envio: toda ferramenta de escrita em `ask` na Etapa 8 e objetos criados em rascunho ou pausados.

**Saída:** `MCP | Função | ID na Central ou fonte oficial | Modo inicial | Escrita liberada quando | Credencial e dono | Regra de permissão`.

**Checkpoint:** algum MCP com escrita liberada no primeiro dia? Algum token em arquivo?

### Etapa 8 · Permissões seguras
**Objetivo:** deixar escrito o que o agente faz sozinho e o que exige "sim".
1. **Tabela de ações:**

| Ação | Sozinho | Exige "sim" | Bloqueado |
|---|---|---|---|
| Ler arquivos do projeto, pesquisar na web | Sim | | |
| Abrir página da web (WebFetch) | Só domínios liberados, nos níveis 3 e 4 | Sim, nos níveis 1 e 2 | |
| Criar e editar arquivos nas pastas de trabalho (com backup) | Sim | | |
| Editar CLAUDE.md, `.claude/` e `.mcp.json` | | Sim | |
| Rodar comando no terminal, instalar componente ou pacote | | Sim | |
| Ler dados por MCP em modo leitura | Sim, depois do teste | | |
| Criar rascunho ou objeto pausado por MCP | | Sim | |
| Ativar, publicar, enviar, mudar orçamento, lance ou público | | Sim, ação por ação | |
| Apagar arquivo, `git push`, ler `.env` ou credenciais | | | Sim |

2. **settings.json da equipe** (sintaxe conferida em dez/2026; confira com `/permissions`):
```json
{
  "permissions": {
    "allow": ["Read", "Grep", "Glob", "WebSearch", "Edit(./oferta/**)", "Edit(./pesquisa/**)", "Edit(./copy/**)", "Edit(./criativos/**)", "Edit(./trafego/**)", "Edit(./analise/**)", "Edit(./handoffs/**)"],
    "ask": ["Bash", "WebFetch", "Edit(./CLAUDE.md)", "Edit(./.claude/**)", "Edit(./.mcp.json)", "mcp__<servidor-com-escrita>"],
    "deny": ["Read(./.env)", "Read(./.env.*)", "Bash(rm:*)", "Bash(git push:*)"],
    "disableBypassPermissionsMode": "disable"
  }
}
```
   WebFetch fica em `ask` nos níveis técnicos 1 e 2, porque abrir qualquer página enquanto o agente lê o projeto inteiro abre espaço para instrução escondida na página e vazamento de dados; nos níveis 3 e 4, pode ir para `allow` só com os domínios de trabalho, no formato `WebFetch(domain:exemplo.com.br)`. O nome do servidor é a chave em `.mcp.json` (ex.: `analytics-mcp` no Google Analytics oficial); `mcp__servidor` vale para todas as ferramentas dele e `mcp__servidor__ferramenta` para uma só. Para quem opera sozinho, as mesmas regras vão em `settings.local.json`; para a equipe, em `settings.json` com `--scope project`.
3. **Hooks da Central:** produtividade/backup-before-edit (cópia antes de cada edição) e, no macOS, produtividade/aviso-ao-terminar-mac.
4. **Hábitos:** modo de plano (Shift+Tab) em tarefa grande; nunca rodar com as permissões desligadas; conferir `/permissions` depois de instalar qualquer setting.

**Checkpoint:** toda ação de gasto, publicação, envio ou exclusão está em ask ou deny? O modo que desliga permissões está bloqueado?

### Etapa 9 · SOPs semanais em comandos e plano de 7 dias
**Objetivo:** a rotina da semana rodando por comandos, e a equipe adotada em 7 dias.
1. **Semana em comandos** (frameworks/produtividade/sprint-semanal-de-operacao e produtividade/sop-com-ia): segunda `/planejar-semana` (fila ICE e 3 a 5 compromissos); terça e quarta, produção com os prompts mestres (`/vsl-do-zero`, `/criativos-em-escala`); quinta `/subir-rascunhos` (`/campanha-meta-ads` em modo planejar, rascunhos pausados); sexta `/relatorio-semanal` (exports e vendas pagas, decisões para aprovar). Cada SOP com os 7 campos: gatilho, entrada, passos, prompt, checagem, saída, dono e prazo.

**Saída 1:** `SOP | Dia | Comando | Subagente | Entrada | Saída | Checagem | Aprovação humana`.

2. **Plano de 7 dias** (cada dia dentro de {{horas_para_implantar}}):

| Dia | Foco | O que roda | Entrega real | Pronto quando |
|---|---|---|---|---|
| 1 | Pasta e regras | Template, hook, settings, CLAUDE.md da Etapa 5 | Pasta montada | `/permissions` mostra as regras da Etapa 8 |
| 2 | Contexto | `/contexto-da-oferta` | `oferta/contexto-da-oferta.md` importado no CLAUDE.md | Sessão nova responde sobre a oferta sem colar nada |
| 3 | Pesquisa | Subagente pesquisador, Firecrawl ou Apify em leitura | Dossiê em `pesquisa/` e handoff para copy | Fontes citadas, frases reais do público |
| 4 | Copy | Um prompt mestre de copy | Uma peça real pronta para a revisão do dono | Prova com fonte ou [PROVA A INSERIR]; nada inventado |
| 5 | Criativos | `/criativos-em-escala` | Roteiros e briefing para o editor | Peças diferentes em 3 dimensões |
| 6 | Tráfego e análise | Export CSV, `/diagnostico-de-metricas-de-campanha`, MCP de analytics em leitura | Leitura da semana e lista "aguarda sim" | Nenhuma ação de gasto executada |
| 7 | Revisão | Medir horas, ajustar CLAUDE.md, virar a SOP top 1 em comando | Primeira SOP rodando por `/comando` | Horas antes e depois registradas |

3. **Métricas de adoção:** horas por semana nas tarefas do top 8 (antes e depois), entregas por semana, pedidos de refação, erros pegos na revisão humana e incidentes de permissão (meta 0).

**Checkpoint:** todo dia tem entrega real e critério de pronto? Alguma etapa pede mais horas do que {{horas_para_implantar}}?

## 6. Entregável final
**ENTREGÁVEL:** equipe montada em arquivos + comandos de instalação + plano de 7 dias. **NÃO ENTREGAR:** aula sobre IA, lista de ferramentas sem ID, componente instalado sem "sim", token em arquivo, subagente com permissão de gastar ou enviar.

Ordem fixa:
1. **Resumo** (até 5 linhas): modo, funções cobertas, componentes escolhidos, horas por semana em jogo, status do contrato.
2. Contrato com o status de cada critério.
3. Mapa de tarefas com ICE (Etapa 1).
4. Equipe por função e tabela de peças (Etapa 2).
5. Componentes com fonte e bloco de instalação para {{sistema_operacional}} (Etapa 3).
6. Árvore de pastas (Etapa 4).
7. CLAUDE.md completo (Etapa 5).
8. Subagentes e comandos completos (Etapa 6).
9. MCPs (Etapa 7) e settings.json com a tabela de ações (Etapa 8).
10. SOPs da semana e plano de 7 dias (Etapa 9).
11. Links em texto puro, um por linha: site da Central, `llms.txt`, `api/catalog.json`, páginas oficiais dos MCPs externos.
12. Riscos (até 5 linhas).
13. Handoff:
```
HANDOFF DO PROJETO
Projeto:
Etapa concluída: Equipe de agentes no Claude Code · <modo> · <data>
Agente: IA e operação
Objetivo:
Entradas utilizadas:
Evidências confirmadas: <IDs conferidos e fonte>
Hipóteses abertas: <horas estimadas, MCPs externos não conferidos>
Decisões aprovadas: <instalações e conexões que receberam sim>
Artefatos produzidos: CLAUDE.md, subagentes, comandos, settings, plano de 7 dias
Riscos e restrições:
Métrica principal: horas por semana devolvidas nas tarefas do top 8, com 0 incidente de permissão
Portão de aprovação: pendente: <instalação, MCPs com escrita>
Próximo agente: <ia/diagnostico-de-stack-de-ia | ia/arquiteto-de-prompts>
Próxima ação única:
```
Destino ({{destino}}): na pasta do projeto, cada arquivo no caminho indicado e o resto em `oferta/equipe-de-agentes.md`; Google Docs ou Notion com uma guia por bloco, código em bloco de código e texto limpo, sem `#` nem `*` soltos fora dos arquivos.

## 7. Autoverificação final
Antes de entregar, marque cada item como CONCLUÍDO, PARCIAL (com o porquê e o número real) ou BLOQUEADO (com o que destrava). Corrija o que falhar.
- [ ] Inventário `RECEBIDO X/N` feito e fonte do catálogo registrada com data.
- [ ] Todas as tarefas com função, horas, risco, degrau e ICE; top 8 e top 3 marcados.
- [ ] As 5 funções cobertas ou declaradas ausentes, cada uma com pastas, handoff e revisão humana.
- [ ] Todo ID conferido no catálogo nesta execução; nenhum ID inventado.
- [ ] Comandos de instalação com a sintaxe real do instalador e `--dry-run` primeiro.
- [ ] Marketplace e kits com `/plugin marketplace add tripangledigitalltda-star/central-de-ia` e `/plugin install <kit>@trip-angle`.
- [ ] CLAUDE.md completo, até 120 linhas, sem segredo.
- [ ] Subagentes com `description`, ferramentas mínimas e handoff; nenhum com escrita em conta.
- [ ] MCPs em leitura no começo, credencial fora do chat e dos arquivos.
- [ ] settings.json com gasto, publicação, envio e exclusão em ask ou deny.
- [ ] SOPs da semana com os 7 campos e o comando de cada uma.
- [ ] Plano de 7 dias com entrega real e critério de pronto, dentro das horas.
- [ ] Fatos de ferramenta com a marca de conferência.
- [ ] Varredura de resíduos: nada de "placeholder", "a confirmar", "versão" solta, arquivo cortado ou nota de processo. Os únicos campos permitidos nos arquivos são os `< >` que o usuário preenche.

## 8. Limites e riscos
- Nada é instalado, conectado, ativado, publicado, enviado ou apagado sem "sim" no chat, ação por ação. Instalação começa com `--dry-run`.
- Credenciais nunca passam pelo chat nem ficam em arquivo do projeto. Login, OAuth, 2FA e chaves ficam com o dono da conta.
- Agente que mexe em dinheiro, conta de anúncio ou envio para clientes só prepara rascunho ou objeto pausado; a ativação é humana.
- Conteúdo que a equipe produz segue as regras do CLAUDE.md e passa pela revisão do dono antes de publicar.
- **Riscos** (até 5 linhas, separados): comandos e sintaxe do Claude Code mudam entre versões; MCP de terceiros pode ler mais do que precisa; economia de horas é estimativa até a medição do dia 7; repositório externo instalado sem leitura da licença e do código é risco de segurança.
- O que não puder ser feito vai para "Não executado e por quê", com o que destrava.
