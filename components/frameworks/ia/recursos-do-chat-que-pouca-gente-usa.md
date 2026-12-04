---
title: Recursos do chat que pouca gente usa (e o Projeto da oferta)
description: Os recursos de Claude, ChatGPT, Gemini e Copilot que mudam o resultado no marketing (projetos com instruções e arquivos, memória, busca na web, pesquisa profunda, artifacts e canvas, voz, conectores, agente no navegador e cadernos tipo Gemini Notebook), o que cada um resolve, onde existe e o passo a passo para montar um Projeto da oferta que guarda o contexto e economiza créditos.
when: Use quando você reexplica a oferta em todo chat novo, quando o limite de uso acaba no meio da semana, quando a resposta esquece regras que você já deu ou ao começar a trabalhar uma oferta nova com IA.
origin: Recursos dos assistentes de IA conferidos em dez/2026, organizados para a rotina de marketing; Projeto da oferta no padrão Trip Angle com o Prompt Mestre 0
tags: [ia, chat, projetos, memória, pesquisa profunda, conectores, contexto da oferta, economia de créditos]
author: Trip Angle
---
## O que é
A maioria das pessoas usa o chat como caixa de pergunta: abre conversa nova, explica a oferta, pede, corrige seis vezes e começa tudo de novo no dia seguinte. Os assistentes têm recursos que resolvem exatamente isso: guardam o contexto, pesquisam com método, deixam o texto ao lado para editar, leem o seu Drive e clicam por você.

Por que isso economiza: a IA não lembra a conversa sozinha. A cada mensagem, o assistente reenvia a conversa inteira e os arquivos para o modelo, e o plano conta esse volume em tokens (pedacinhos de texto que a IA processa) ou em mensagens. Conversa longa deixa cada mensagem mais cara e a resposta mais distraída. Os nomes e as cotas mudam; tudo aqui foi conferido em dez/2026; confira na fonte.

### Os recursos e onde existem
| Recurso | O que é, em uma linha | O que resolve no marketing | Onde existe |
|---|---|---|---|
| **Projetos com instruções e arquivos** | Uma pasta com regras fixas e arquivos que toda conversa dentro dela já recebe | Parar de reexplicar a oferta: todo chat nasce sabendo público, tom, preço e decisões travadas | Claude e ChatGPT: Projetos. Gemini: Gems (assistente com instruções e arquivos) e cadernos. Copilot: recurso parecido conforme a versão (confira). No grátis, com limite de quantidade (confira na fonte) |
| **Memória** | O assistente guarda fatos seus entre conversas: negócio, preferências, estilo | Respostas no seu tom sem repetir quem você é | Claude, ChatGPT, Gemini e Copilot, com nomes e controles diferentes. No ChatGPT dá para deixar a memória só dentro do projeto; nos outros, confira se a memória separa por projeto |
| **Busca na web** | O chat consulta a internet na hora e mostra os links | Preço de concorrente, notícia, tendência, regra nova de plataforma de anúncio | Todos. Ligue quando a resposta depende de algo recente; desligue para escrever copy |
| **Pesquisa profunda** | Um agente planeja a pesquisa, lê dezenas de fontes por alguns minutos e entrega relatório com links | Pesquisa de mercado, mapa de concorrentes, perfil de público, levantamento de ofertas | Claude, ChatGPT e Gemini (cada um com o seu nome: Pesquisa, deep research, Deep Research). No grátis, poucos usos por mês quando existe (confira na fonte) |
| **Artifacts e canvas** | O texto, a página ou o app aparece numa janela ao lado, e você edita por trechos | Editar VSL e página bloco a bloco sem reescrever tudo; protótipo de quiz, calculadora ou página | Claude: Artifacts. ChatGPT e Gemini: Canvas. Copilot: Pages |
| **Voz** | Conversar falando, em tempo real, ou ditar em vez de digitar | Brainstorm de ângulos no carro, treinar pitch e resposta a objeções, ditar um briefing longo | Claude: modo de voz e ditado. ChatGPT: voz. Gemini: Gemini Live. Copilot: voz |
| **Conectores (apps)** | Ligações que deixam o chat ler, e às vezes escrever, no Drive, Gmail, Notion, Canva, Figma, HubSpot e outros | Puxar a planilha de vendas, o doc da copy ou o briefing do Notion sem baixar e subir arquivo | Claude: Conectores (muitos usam MCP, o padrão aberto que liga IA a apps). ChatGPT: Apps (antes chamados conectores). Gemini: apps do Google (Gmail, Drive, YouTube, Maps). Copilot: conectores conforme a versão (confira) |
| **Agente no navegador** | A IA abre páginas, clica, preenche e copia por você, enquanto você assiste | Levantar dados de 30 páginas de concorrentes, preencher planilha a partir de sites, conferir os links de um funil | Claude: Claude in Chrome e Claude Cowork, nos planos pagos. ChatGPT: modo agente. Gemini: navegação automática no Chrome, começando pelos EUA e por assinantes. Copilot: ações no Edge. Disponibilidade varia por plano e país (confira na fonte) |
| **Cadernos (tipo Gemini Notebook)** | Uma pasta de fontes (PDF, áudio, vídeo, site) em que a IA responde só com base nelas e mostra de onde tirou | Estudar 20 aulas, organizar a voz do cliente, virar uma pesquisa em resumo em áudio para ouvir | Gemini Notebook, antigo NotebookLM (sites/pesquisa/gemini-notebook), que também abre no app do Gemini. Projetos do Claude e do ChatGPT cobrem parte disso. Código aberto: repos/pesquisa/open-notebook |

### Outros recursos que valem o clique
| Recurso | Para que serve | Onde |
|---|---|---|
| Criar arquivos | Sai do chat o PowerPoint, o Word, a planilha ou o PDF pronto | Claude e ChatGPT; no Microsoft 365, o Copilot |
| Análise de dados com código | Você sobe o CSV e a conta é calculada, não estimada | Claude, ChatGPT e Gemini |
| Tarefas agendadas | Um pedido roda sozinho em dia e hora marcados (ex.: resumo de concorrentes toda segunda) | ChatGPT e Gemini têm no chat; no Claude Code, /schedule (confira na fonte) |
| Modo estudo | O chat ensina por perguntas, em vez de entregar a resposta pronta | Claude, ChatGPT e Gemini têm modos de aprendizado, com nomes diferentes |
| Chat temporário | Conversa que não entra na memória | Claude, ChatGPT e Gemini. Use para testar outra oferta sem misturar |
| Editar a mensagem | Em vez de mandar "corrige isso", você edita o pedido original e gera de novo; a conversa não cresce | Todos |
| Skills | Pacotes de instruções que o agente carrega quando a tarefa pede | Claude e agentes de terminal; veja frameworks/ia/skills-e-plugins-em-qualquer-agente |

## Como aplicar: montar o Projeto da oferta
O Projeto da oferta é uma pasta no assistente com as regras e os arquivos de uma oferta. Toda conversa dentro dela começa sabendo tudo, e você gasta crédito com o trabalho, não com explicação.

1. **Gere o bloco da oferta.** Rode o prompt estrategia/contexto-da-oferta (Prompt Mestre 0) com tudo o que existe: links, páginas, checkout, transcrições, decisões. Peça as duas versões, completa (até 120 linhas) e curta (até 30). Se você preencheu a página Meu perfil no site da Central, o oferta.md baixado entra como material.
2. **Crie um projeto por oferta.** Não um por cliente, nem um por tarefa. No Claude e no ChatGPT, Projeto; no Gemini, Gem. Nome = nome da oferta.
3. **Escreva as instruções do projeto.** Só o que vale em toda conversa, em até 25 linhas: a oferta em 2 linhas, qual arquivo é a fonte da verdade, o que é só referência, tom, mercado e idioma, formato de entrega e as regras da casa (não inventar número, depoimento ou link; perguntar tudo numa mensagem só; pedir "sim" antes de gastar, publicar ou enviar).
4. **Suba poucos arquivos, em texto.** No máximo 7, em .md ou .txt. PDF escaneado, print e arquivo duplicado pesam e confundem.

| Arquivo | O que tem | Sai de |
|---|---|---|
| 01-contexto-da-oferta.md | Bloco completo da oferta | estrategia/contexto-da-oferta |
| 02-publico-e-linguagem.md | Dores, desejos, objeções e frases reais do público | estrategia/avatar-e-pesquisa-de-publico ou estrategia/linguagem-do-cliente |
| 03-provas-reais.md | Depoimentos reais autorizados e números com fonte | Seu material |
| 04-copy-aprovada.md | O que está no ar: headline, lead, hooks vencedores | Suas peças aprovadas |
| 05-referencias.md | Concorrentes e ideias de fora, com o aviso "só referência, não é a oferta" | Sua pesquisa |
| 06-decisoes-e-handoffs.md | Decisões datadas e o handoff de cada missão | Fim de cada chat |

5. **Ajuste memória, busca e conectores.** Memória: se o assistente deixa separar por projeto, separe; se não deixa e você trabalha várias ofertas, use chat temporário para testar a outra. Busca: ligada só nos chats de pesquisa. Conectores: só a pasta da oferta no Drive, em modo leitura no começo.
6. **Abra um chat por missão.** "Pesquisa de comentários", "Leads da VSL", "Hooks da semana", "Leitura de métricas". Missão terminada, chat encerrado; o próximo começa leve.
7. **Peça a missão inteira de uma vez.** Use os prompts mestres da Central, que já vêm em execução única, e diga tom e tamanho no pedido. Para corrigir, edite a mensagem original em vez de mandar "mais curto".
8. **Feche cada missão com handoff.** Peça "gere o handoff e as mudanças para o 01-contexto-da-oferta.md" e troque o arquivo no projeto (substitua, não acumule versões). Uma vez por mês, rode estrategia/contexto-da-oferta no modo atualizar ou auditar.
9. **Leve o bloco curto para fora.** Em outro assistente, no Lovable, num caderno do Gemini Notebook ou na pasta do projeto de um agente de terminal (como oferta.md, citado no CLAUDE.md ou no AGENTS.md), cole o bloco curto. Contexto portátil é trocar de ferramenta sem recomeçar (frameworks/ia/agentes-de-terminal-comparados).

### Onde o crédito vai embora
| Hábito que gasta | Troca no Projeto da oferta |
|---|---|
| Explicar a oferta em todo chat novo | Instruções e arquivos já carregados |
| Uma conversa de 80 mensagens para tudo | Um chat por missão |
| Seis rodadas de "mais curto", "mais agressivo" | Tom e tamanho no pedido; editar a mensagem original |
| Subir o mesmo PDF de 40 páginas toda vez | Arquivo de texto limpo, uma vez, no projeto |
| Busca na web ligada para escrever copy | Busca só quando a resposta depende de algo recente |
| Pesquisa profunda para pergunta simples | Pesquisa profunda só para relatório de mercado |

Os arquivos do projeto também contam no uso: alguns assistentes leem tudo a cada conversa, outros buscam só o trecho necessário. Nos dois casos, arquivo enxuto custa menos e responde melhor.

## Exemplo: Projeto "Bolo de Pote Lucrativo"
Curso de bolos de pote de R$ 97, para mulheres de 30 a 50 anos que querem renda extra.

Instruções do projeto:
```text
Oferta: Bolo de Pote Lucrativo, curso online de R$ 97 para mulheres de 30 a 50 anos que querem renda extra vendendo bolo de pote em casa.
Fonte da verdade: 01-contexto-da-oferta.md. Se a conversa contradizer o arquivo, o arquivo vale e você aponta o conflito.
05-referencias.md é de concorrentes: use a estrutura, nunca o texto.
Tom: próximo e direto, com as palavras das alunas de 02-publico-e-linguagem.md.
Mercado e idioma: Brasil, português do Brasil.
Entrega: tabelas para análise; texto corrido só na peça final. Sem introdução.
Não invente número, depoimento ou link; onde faltar, escreva [PREMISSA].
Pergunte o que faltar numa única mensagem antes de começar.
Antes de qualquer coisa que gaste, publique ou envie, pare e peça "sim".
```

Arquivos: os seis da tabela acima. Chats abertos no mês: "Pesquisa de comentários das alunas", "Leads da VSL", "Hooks da semana", "Leitura de métricas". Primeira mensagem do chat de leads: "Rode o prompt copy/leads-de-vsl com os arquivos do projeto. Missão: 3 leads para o ângulo 'começar com o que já tem na cozinha'."

Antes, cada chat novo começava com duas ou três mensagens explicando a oferta e terminava com várias rodadas de ajuste. Depois, a primeira mensagem já é o pedido, e o handoff de cada missão alimenta a próxima.

## Erros comuns
- Um projeto para todas as ofertas: público, preço e promessa se misturam.
- Subir 40 arquivos "para garantir": a IA se perde e o uso sobe.
- Deixar material de concorrente sem marcar como referência: ele vira posicionamento.
- Conversa eterna dentro do projeto, em vez de um chat por missão.
- Memória ligada para tudo e respostas "lembrando" de outra oferta ou de outro cliente.
- Ligar conector com permissão de escrita no primeiro dia ou deixar o agente no navegador sozinho em conta de anúncio ou checkout.
- Colar senha, token ou chave de API no chat ou nos arquivos do projeto.
- Mudar preço ou promessa e não atualizar o 01-contexto-da-oferta.md.

## Prompt para aplicar
Preencha: bloco_da_oferta, assistente, tarefas_frequentes, arquivos_disponiveis e regras_da_casa.

```text
Você é especialista em configurar assistentes de IA para marketing. Monte o meu Projeto da oferta.

Bloco de contexto da oferta (gerado pelo prompt estrategia/contexto-da-oferta): {{bloco_da_oferta}}
Assistente onde vou montar (Claude, ChatGPT, Gemini ou outro): {{assistente}}
Tarefas que faço toda semana com IA: {{tarefas_frequentes}}
Arquivos que já tenho (nome e o que contém): {{arquivos_disponiveis}}
Regras da casa (tom, termos vetados, formato de entrega): {{regras_da_casa}}

Entregue, nesta ordem:
1. Instruções do projeto prontas para colar (até 25 linhas): oferta em 2 linhas, fonte da verdade, referência separada da oferta, tom, mercado e idioma, formato de entrega e as regras: não inventar número, depoimento ou link ([PREMISSA] onde faltar), perguntar tudo numa mensagem só e pedir "sim" antes de gastar, publicar ou enviar.
2. Lista de arquivos do projeto: nome | o que entra | de qual arquivo meu sai | quando atualizar. No máximo 7, em .md ou .txt. Aponte duplicatas e o que deixar de fora.
3. Ajustes no assistente: memória, busca na web, conectores e agente, com ligar ou desligar e o motivo. Recurso cujo nome você não tem certeza: descreva a função e escreva "(confira na fonte)".
4. Roteiro de chats: um por tarefa frequente, com o nome do chat e a primeira mensagem pronta, citando o prompt da Central quando houver.
5. Rotina de manutenção: o que atualizar ao fim de cada missão e uma vez por mês.
Sem introdução. Nunca peça senha, chave ou token.
```
