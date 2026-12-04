---
title: Delegar tarefa para a IA (ciclo CRIA)
description: Quatro passos para entregar uma tarefa a um modelo ou agente e receber pronta na primeira vez: Contexto, Resultado esperado, Instruções e limites, Auditoria. Serve para ChatGPT, Claude, Claude Code, Codex e agentes no n8n.
when: Use antes de pedir qualquer tarefa que leve mais de 5 minutos para a IA, quando a resposta vem genérica, quando você precisa refazer o pedido várias vezes ou ao transformar uma tarefa repetida em prompt fixo.
origin: Boas práticas de engenharia de prompt e de delegação para agentes; versão Trip Angle
tags: [ia, delegação, prompts, agentes, produtividade]
author: Trip Angle
---
## O que é
A maioria das respostas ruins de IA vem de pedido incompleto, não de modelo ruim. O ciclo **CRIA** organiza o pedido como você briefaria um profissional novo e caro:

| Letra | Pergunta | O que entra |
|---|---|---|
| **C**ontexto | O que a IA precisa saber que só eu sei? | Oferta, público, números, o que já foi tentado, arquivos e links, para que serve a entrega |
| **R**esultado esperado | Como é a entrega pronta? | Formato (tabela, documento, código, roteiro), tamanho, quantidade, exemplo de "bom", critério de pronto |
| **I**nstruções e limites | Como fazer e o que não fazer? | Etapas na ordem, ferramentas que pode usar, o que é proibido (dados inventados, depoimentos fabricados), quando parar e perguntar |
| **A**uditoria | Como saber se ficou bom? | Checklist que a própria IA confere antes de entregar, e o que você vai conferir depois |

## Como aplicar
1. **Escreva o Resultado primeiro.** Se você não consegue descrever a entrega pronta em 3 linhas, a tarefa ainda não está clara para você.
2. **Junte o Contexto num bloco só.** Cole o que tiver: briefing, transcrição, prints, planilha. Diga o que é cada anexo.
3. **Quebre em etapas** quando a tarefa tiver mais de uma decisão (pesquisar → decidir → escrever → revisar).
4. **Ponha limites explícitos.** "Não invente números; onde faltar, marque [PREMISSA]." "Pergunte tudo o que faltar numa única mensagem antes de começar."
5. **Peça a autoverificação.** A IA confere cada item do critério de pronto e diz o que não conseguiu cumprir.
6. **Revise e salve.** Se a resposta ficou boa, o pedido vira prompt fixo (ou comando no Claude Code). Se não ficou, ajuste o ponto do CRIA que faltou, não o texto todo.

## Qual ferramenta para qual tarefa
| Tarefa | Melhor lugar |
|---|---|
| Texto, copy, análise de documento | Chat (Claude, ChatGPT) com o prompt mestre da Central |
| Tarefa com muitos arquivos, páginas, código, planilhas | Claude Code ou Codex na pasta do projeto, com skills e comandos instalados |
| Tarefa repetida todo dia ou toda semana | Comando no Claude Code ou fluxo no n8n/Make |
| Tarefa que mexe em conta de anúncio, dinheiro ou envio para clientes | IA prepara, humano confere e aprova |

## Exemplo: pedido ruim x pedido CRIA
Ruim: "Faz 10 anúncios para o meu curso de confeitaria."

CRIA:
- **Contexto:** curso de bolos de pote para vender em casa, R$ 97, público mulheres 30 a 50 que querem renda extra. Ângulo vencedor atual: "começar com o que já tem na cozinha". Anexo: 40 comentários de alunas.
- **Resultado:** 10 roteiros de UGC de 30s em tabela (hook 0–3s, corpo, CTA), 3 ângulos diferentes, cada um com a frase da aluna que inspirou.
- **Instruções e limites:** usar a linguagem dos comentários; CTA para a página; nada de número ou depoimento inventado.
- **Auditoria:** confira se cada hook tem menos de 12 palavras, se cada um traz a frase da aluna que o inspirou e se os 3 ângulos são de fato diferentes.

## Erros comuns
- Pedir "melhore" sem dizer melhor em quê.
- Mandar a tarefa inteira sem anexos e depois culpar a IA por inventar.
- Aceitar a primeira resposta sem auditoria.
- Deixar agente com acesso a conta de anúncio ou envio de mensagem sem aprovação humana.

## Prompt para aplicar
Preencha: tarefa, contexto, resultado_esperado, limites.

```text
Vou delegar uma tarefa para você. Antes de executar, leia tudo e me pergunte numa única mensagem o que faltar.

TAREFA: {{tarefa}}
CONTEXTO (o que só eu sei, anexos e para que serve): {{contexto}}
RESULTADO ESPERADO (formato, tamanho, quantidade, critério de pronto): {{resultado_esperado}}
LIMITES (o que não fazer, quando parar): {{limites}}

Execute em etapas: 1) confirme o entendimento em 3 linhas; 2) faça a tarefa; 3) confira cada critério de pronto e marque OK ou FALTOU com o motivo; 4) liste as premissas que você assumiu.
Não invente números, links ou depoimentos. Onde faltar dado, escreva [PREMISSA].
```
