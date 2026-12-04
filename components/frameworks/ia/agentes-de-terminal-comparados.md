---
title: Agentes de terminal comparados (Claude Code, Codex, Copilot, Antigravity e IA local)
description: Compara Claude Code, OpenAI Codex, GitHub Copilot (app, CLI e agente na nuvem), Antigravity CLI do Google e a opção local com Ollama em como se usa, plano grátis ou mais barato, pontos fortes, para quem é e plugins, skills e MCP. Diz qual usar em cada tarefa de marketing, como começar em 10 minutos em cada um sem programar e como usar dois juntos, com um revisando o outro.
when: Use antes de assinar ou instalar um agente de terminal, quando não sabe se fica com Claude Code, Codex, Copilot ou Antigravity, quando o Gemini CLI parou de funcionar na sua conta pessoal, quando os dados não podem sair do computador ou quando quer uma segunda IA revisando a primeira.
origin: Documentação oficial de Anthropic, OpenAI, GitHub, Google e Ollama, conferida em dez/2026; versão Trip Angle para quem trabalha com marketing e não programa
tags: [ia, agentes, claude code, codex, copilot, antigravity, ollama, terminal, comparação]
author: Trip Angle
---
## O que é
Agente de terminal é uma IA que trabalha dentro de uma pasta do seu computador: lê os arquivos, cria e edita documentos, roda comandos e entrega o trabalho pronto, pedindo licença antes das ações que importam. Terminal é a janela de texto onde se digitam comandos (Terminal no Mac, PowerShell no Windows). Quase todos também têm app de desktop, então dá para usar sem decorar comando.

A diferença para o chat: o agente trabalha com os seus arquivos de verdade (a pasta da oferta, os CSVs exportados do Gerenciador, as páginas em HTML, os roteiros). Você descreve o resultado e ele faz as etapas. Quem não quer terminal de jeito nenhum pode começar pelo Claude Cowork (agente de trabalho no app de desktop do Claude) ou pelos apps de desktop do Codex e do Copilot.

Termos que aparecem abaixo:
- **CLI:** a versão do agente que roda no terminal.
- **Skill:** receita em arquivo (SKILL.md) que o agente segue quando a tarefa combina. Veja frameworks/ia/skills-e-plugins-em-qualquer-agente.
- **MCP:** conector que liga o agente a outro serviço (Notion, Drive, Meta Ads) para ler ou agir lá.
- **Plugin:** pacote que instala skills, comandos e MCPs de uma vez.
- **Cota:** quanto você pode usar antes de bater o limite do plano.
- **BYOK:** usar a sua própria chave de API (a credencial de cobrança de uma empresa de IA) no lugar do plano da ferramenta.

Preços, cotas e nomes de plano mudam quase todo mês. Os valores abaixo foram conferidos em dez/2026; confira na fonte antes de assinar.

| Ferramenta | Como se usa | Plano grátis ou mais barato | Pontos fortes | Para quem é | Plugins, skills e MCP |
|---|---|---|---|---|---|
| **Claude Code** (Anthropic) | Terminal (`claude`), aba Code do app Claude Desktop, extensão de editor e celular (Remote Control) | Não entra no plano grátis; a partir do Claude Pro, cerca de US$ 20 por mês (conferido em dez/2026; confira na fonte) | Texto e copy em português, tarefas longas com muitos arquivos, subagentes, tarefas agendadas (`/schedule`), Remote Control pelo celular, ditado por voz | Quem quer um assistente fixo na pasta da oferta para copy, páginas, relatórios e organização | Marketplace de plugins (`/plugin`), diretório oficial anthropics/claude-plugins-official, skills sincronizadas com a conta claude.ai, MCP, kits da Central |
| **OpenAI Codex** | App de desktop, terminal (`codex`), extensão de editor e tarefas na nuvem (`codex --cloud`) | App de desktop no ChatGPT Free e Go com uso leve; Plus a US$ 20 por mês para uso diário (conferido em dez/2026; confira na fonte) | Revisão e caça a erro, tarefas na nuvem em paralelo, aproveita a assinatura do ChatGPT que você já tem | Quem já usa ChatGPT; quem quer uma segunda opinião sobre o trabalho de outro agente | Marketplace oficial openai/plugins (`/plugins`), skills SKILL.md, MCP; o antigo openai/skills foi descontinuado |
| **GitHub Copilot** | Copilot app (desktop Mac, Windows e Linux), Copilot CLI (`copilot`) e agente na nuvem (cloud agent, antigo coding agent) com tarefas pelo site, celular, Slack ou Teams | Free a US$ 0 (2.000 completions por mês, chat e agente limitados, CLI e MCP incluídos); Pro US$ 10, Pro+ US$ 39, Max US$ 100; cobrança por uso (AI Credits) desde jun/2026; agente na nuvem só nos pagos (conferido em dez/2026; confira na fonte) | Começa grátis, vários modelos no mesmo lugar, BYOK no app, Copilot Spaces (base de conhecimento) no Free, Claude e Codex dentro do GitHub (Agent HQ) nos planos pagos (confira a partir de qual) | Quem quer começar sem pagar; quem já usa GitHub; equipes | Aba Customize do app (MCPs, plugins e skills), awesome-copilot, GitHub MCP Registry (github.com/mcp) com botão Install |
| **Antigravity CLI** (Google) | Terminal (`agy`); o Google Antigravity também existe como editor de agentes (sites/dev/google-antigravity) | Grátis com cota semanal (detalhes da cota: confira na fonte); planos pagos do Google AI têm mais cota | Substitui o Gemini CLI, que deixou de atender contas pessoais (grátis, AI Pro e Ultra) em 18/06/2026; modelos Gemini com a sua conta Google | Quem vive no Google e quer testar um agente sem cartão | Skills e MCP com configuração própria; quem vem do Gemini CLI precisa reinstalar skills e MCPs |
| **IA local** (Ollama) | Ollama instalado no computador; `ollama launch claude`, `ollama launch codex` ou `ollama launch opencode` abre o agente usando um modelo que roda na sua máquina | Grátis; o custo é a máquina (memória e placa de vídeo) e a energia | Com modelo local, o conteúdo não sai do computador; sem cota | Quem lida com planilhas de clientes e dados sensíveis; quem tem computador forte e quer testar sem gastar | Os do agente aberto (skills e MCP do Claude Code ou do Codex); modelos pequenos erram mais ao usar ferramentas |

Para só conversar com documentos privados, sem terminal, existem telas de chat local: Open WebUI, AnythingLLM, Jan e LM Studio. Elas não são agentes de terminal.

## Como aplicar
1. **Liste as 5 tarefas que mais tomam seu tempo**, com horas por semana. A escolha sai da tarefa, não do hype.
2. **Separe o que tem dado sensível** (planilha de alunos, telefones, financeiro). Isso vai para a IA local ou é anonimizado antes.
3. **Escolha um agente principal** pela tabela abaixo e pelo orçamento. Um só nas duas primeiras semanas.
4. **Faça o começo de 10 minutos** numa pasta de teste, nunca na pasta pessoal inteira.
5. **Depois de duas semanas, adicione um revisor** de outra empresa (seção "Como usar dois juntos").
6. **Revise a escolha a cada 3 meses.** Preço, cota e recurso mudam; o que era melhor em junho pode não ser em dezembro.

### Quando usar cada um (tarefas de marketing)
| Tarefa | Primeira escolha | Também serve | Por quê |
|---|---|---|---|
| Copy longa com os arquivos da oferta (VSL, página, sequência de e-mails) | Claude Code | Codex | Lê a pasta inteira antes de escrever e escreve bem em português |
| Montar ou ajustar página em HTML | Claude Code ou Codex | Copilot | Cria, testa no navegador e corrige no mesmo lugar |
| Relatório semanal a partir dos CSVs de Meta, Google e checkout | Claude Code ou Codex | Copilot CLI | Cruza vários arquivos e devolve tabela pronta |
| Organizar pastas de criativos, renomear arquivos, montar planilha de controle | Copilot Free | Antigravity CLI | Tarefa simples, cabe no plano grátis |
| Revisar o trabalho de outro agente (página, copy, automação) | Codex com codex-plugin-cc | Copilot | Modelo de outra empresa pega erros que o primeiro não vê |
| Tarefa longa que roda enquanto você está fora | Copilot cloud agent (pago) ou `codex --cloud` | Claude Code com `/schedule` ou Remote Control | Roda na nuvem e você acompanha pelo celular |
| Pesquisa de concorrentes lendo muitas páginas | Claude Code com MCP de leitura de sites (mcps/pesquisa/firecrawl) | Codex com o mesmo MCP | Lê, resume e grava a tabela na pasta |
| Planilha de alunos ou leads com nome e telefone | IA local (Ollama) | Agente na nuvem com a planilha anonimizada | O dado de cliente não sai da máquina |
| Automação que roda sozinha todo dia num repositório do GitHub | GitHub Agentic Workflows (automações escritas em Markdown que rodam no GitHub Actions) | n8n ou Make (frameworks/produtividade/sop-com-ia) | Descreve a automação em texto, sem montar fluxo |
| Testar agente sem cartão de crédito | Copilot Free | Antigravity CLI | Planos grátis com CLI |

### Como começar em 10 minutos (sem programar)
Crie uma pasta de teste (ex.: `teste-ia`) com 2 ou 3 arquivos de uma oferta: briefing, uma página, um CSV. Para abrir o terminal nela: no Mac, abra o Terminal, digite `cd ` (com espaço), arraste a pasta para a janela e aperte Enter; no Windows, abra a pasta, clique na barra de endereço, digite `powershell` e aperte Enter. Codex e Copilot pelo terminal pedem o Node.js (programa que roda ferramentas feitas em JavaScript; instale a versão LTS do site oficial nodejs.org).

Primeiro pedido, igual nos cinco: "Leia os arquivos desta pasta e me diga em 5 linhas o que é esta oferta e o que falta nela. Não altere nada."

**Claude Code**
1. Assine o Claude Pro ou superior.
2. Sem terminal: app Claude Desktop, aba Code, escolha a pasta. Com terminal: no Mac e no Linux, `curl -fsSL https://claude.ai/install.sh | bash`; no Windows (PowerShell), `irm https://claude.ai/install.ps1 | iex`.
3. Na pasta, digite `claude` e entre com a sua conta no navegador. Mande o primeiro pedido.
4. Kit de IA da Central: `/plugin marketplace add tripangledigitalltda-star/central-de-ia` e depois `/plugin install ta-ia@trip-angle`.

**OpenAI Codex**
1. Use a sua conta do ChatGPT (Free ou Go para testar; Plus para uso diário).
2. Sem terminal: baixe o app Codex no site da OpenAI e abra a pasta. Com terminal: `npm install -g @openai/codex`.
3. Na pasta, digite `codex`, escolha entrar com a conta do ChatGPT e mande o primeiro pedido.
4. Digite `/plugins` para ver o marketplace oficial.

**GitHub Copilot**
1. Crie a conta grátis no GitHub e ative o Copilot Free nas configurações da conta.
2. Sem terminal: baixe o Copilot app. Com terminal: `npm install -g @github/copilot`.
3. Na pasta, digite `copilot`, entre com a conta do GitHub e mande o primeiro pedido.
4. No app, a aba Customize mostra MCPs, plugins e skills; no terminal, `copilot plugin install nome@awesome-copilot`.

**Antigravity CLI**
1. Use a sua conta Google pessoal.
2. No Mac e no Linux, `curl -fsSL https://antigravity.google/cli/install.sh | bash`; no Windows (PowerShell), `irm https://antigravity.google/cli/install.ps1 | iex`.
3. Na pasta, digite `agy`, entre com a conta Google e mande o primeiro pedido. A cota grátis é semanal: guarde para as tarefas que valem.
4. Vindo do Gemini CLI: skills e MCPs não migram sozinhos; reinstale no Antigravity.

**IA local com Ollama**
1. Instale o Ollama pelo site oficial (ollama.com).
2. Baixe um modelo que caiba na memória do seu computador (o app mostra o tamanho) e ajuste o contexto (quanto texto o modelo enxerga de uma vez) para 64 mil tokens ou mais, o recomendado para agentes (conferido em dez/2026; confira na fonte).
3. Na pasta, rode `ollama launch claude` (abre o Claude Code com o modelo local) ou `ollama launch codex`.
4. Mande o primeiro pedido com paciência: em notebook comum, o modelo local é mais lento e erra mais que os da nuvem.

Regras para os cinco: trabalhe numa pasta de projeto, nunca na pasta pessoal inteira; leia o que o agente vai fazer antes de aprovar; dê "sim" explícito antes de gastar, publicar ou enviar; nunca cole senha, token ou chave de API no chat (entre pela tela de login da ferramenta ou preencha você mesmo o arquivo de configuração).

### Como usar dois juntos
Um faz, o outro revisa. Modelos de empresas diferentes erram em lugares diferentes, e a revisão cruzada pega o que passaria batido.

**Claude Code faz, Codex revisa (codex-plugin-cc).** Dentro do Claude Code:
```
/plugin marketplace add openai/codex-plugin-cc
/plugin install codex@openai-codex
/reload-plugins
/codex:setup
```
- `/codex:review`: revisão só de leitura do que mudou.
- `/codex:adversarial-review`: revisão que questiona as escolhas; aceita um foco ("revise a página pensando em quem chega pelo celular").
- `/codex:rescue`: entrega uma tarefa ao Codex (ex.: descobrir por que o formulário não envia).
- `/codex:status` e `/codex:result`: acompanham a tarefa e mostram o resultado.

Precisa de conta do ChatGPT (o Free serve) ou de chave da OpenAI configurada por você, e do Node.js; o uso conta na cota do Codex (conferido em dez/2026; confira na fonte). A revisão olha o que mudou desde o último registro do git (o histórico de versões da pasta). Se a pasta ainda não tem git, peça ao Claude Code: "inicialize o git nesta pasta e registre o estado atual".

| Outra dupla | Como funciona | Quando vale |
|---|---|---|
| Claude Code + Copilot cloud agent | Claude trabalha na sua máquina; tarefas longas vão para o agente na nuvem pelo site ou celular e voltam para revisão | Equipe que já usa GitHub |
| Agente na nuvem + IA local | A IA local separa e anonimiza a planilha; o agente na nuvem trabalha só com o anonimizado | Dados de clientes |
| Qualquer agente + Antigravity CLI | O Antigravity grátis dá a segunda opinião | Orçamento zero |
| Claude e Codex dentro do GitHub (Agent HQ) | A mesma tarefa para os dois e você compara | Planos pagos do Copilot (confira na fonte) |

Regras da dupla: um escreve e o outro só lê e comenta; nunca os dois editando o mesmo arquivo ao mesmo tempo; o pedido de revisão diz o critério ("confira se cada afirmação da página tem prova na pasta"); a passagem de trabalho fica em arquivo (frameworks/ia/equipe-de-agentes-por-funcao).

## Exemplo
Gestora de tráfego freelancer, 3 clientes de infoproduto, notebook comum, orçamento de até R$ 150 por mês, nunca abriu o terminal.

| Necessidade | Escolha | Custo |
|---|---|---|
| Relatório semanal dos 3 clientes a partir dos CSVs | Copilot Free nas 2 primeiras semanas, para aprender sem pressão | Grátis |
| Copy de anúncios e páginas com os arquivos de cada cliente | Claude Code no plano Pro, assinado quando a copy justificou | Plano Pro (confira o valor em reais na fonte) |
| Revisão das páginas antes de mandar ao cliente | Codex com a conta grátis do ChatGPT, via codex-plugin-cc | Grátis, com cota leve |
| Planilha de leads com telefone de um cliente | Ollama no notebook só para separar e contar; nada sobe para a nuvem | Grátis |

Leitura: começou grátis, assinou um plano só quando a tarefa principal pediu, usa um revisor de outra empresa sem custo extra e mantém o dado de cliente fora da nuvem. Cada cliente tem a própria pasta, e o agente nunca abre a pasta de outro.

## Erros comuns
- Escolher pelo vídeo mais viral da semana e não pela tarefa que toma o seu tempo.
- Abrir o agente na pasta pessoal inteira: ele pode ler e mexer em tudo.
- Aprovar tudo sem ler ("sim para tudo") nas primeiras semanas.
- Colar senha, token ou chave de API no chat para "agilizar".
- Tratar preço e cota como fixos; eles mudam e o plano que cabia deixa de caber.
- Insistir no Gemini CLI com conta pessoal depois de 18/06/2026 em vez de migrar para o Antigravity CLI.
- Esperar do modelo local a mesma qualidade dos modelos na nuvem.
- Dois agentes editando os mesmos arquivos ao mesmo tempo.
- Instalar 20 plugins no primeiro dia e não saber qual fez o quê.

## Prompt para aplicar
Preencha: tarefas, orcamento, ferramentas_atuais, computador e dados_sensiveis.

```text
Você é consultor de ferramentas de IA para equipes de marketing que não programam. Me ajude a escolher o agente de terminal certo.

Tarefas que mais tomam meu tempo (uma por linha, com horas por semana): {{tarefas}}
Orçamento mensal para ferramentas de IA: {{orcamento}}
Ferramentas e assinaturas que já tenho: {{ferramentas_atuais}}
Computador e sistema: {{computador}}
Dados sensíveis que passam por essas tarefas (clientes, alunos, financeiro): {{dados_sensiveis}}

Opções: Claude Code, OpenAI Codex, GitHub Copilot (app, CLI ou agente na nuvem), Antigravity CLI e IA local com Ollama.
1. Para cada tarefa, indique o agente principal e uma alternativa, com o motivo em uma frase.
2. Marque as tarefas com dado sensível e diga se vão para a IA local ou se o dado precisa ser anonimizado antes.
3. Monte a combinação final com no máximo 2 agentes: qual faz, qual revisa e o custo mensal total. Use só preço e cota que conseguir conferir na fonte oficial, com a data; o que não conferir, escreva "confira na fonte", sem número.
4. Dê o passo a passo de 10 minutos para começar no agente principal, para quem nunca abriu o terminal.
5. Feche com 3 regras de segurança para a minha operação: em que pasta o agente trabalha, o que pede "sim" antes (gastar, publicar, enviar) e onde ficam senhas e chaves (nunca no chat).
Não invente preço, plano, comando ou recurso.
```
