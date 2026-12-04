---
title: Equipe de agentes por função (pesquisa, copy, criativos, tráfego e análise)
description: Divide o trabalho de marketing entre agentes de IA por função, cada um com missão, entrada, saída e ferramentas próprias, ligados por um bloco de handoff escrito em arquivo, com a revisão humana fixada nos portões em que a operação promete, publica, gasta ou envia.
when: Use ao montar agentes no Claude Code, no n8n ou em qualquer ferramenta de agentes; quando um agente só faz tudo e entrega tudo pela metade; quando ninguém sabe qual IA produziu o quê; ou antes de dar a um agente acesso a conta de anúncio, checkout ou WhatsApp.
origin: Divisão de funções de agências e times de growth aplicada a sistemas de vários agentes (coordenador e especialistas); versão Trip Angle
tags: [ia, agentes, claude code, handoff, revisão humana, operação]
author: Trip Angle
---
## O que é
Um agente que faz pesquisa, copy, criativo e campanha ao mesmo tempo mistura contexto, esquece regras e entrega tudo raso. A equipe por função dá a cada agente **uma missão, uma pasta de entrada, uma pasta de saída e um formato de entrega**. Um coordenador (no Claude Code, a sessão principal) distribui o trabalho, e o humano aprova nos portões.

| Função | Missão | Recebe | Entrega | Ferramentas típicas | Nunca faz sozinho |
|---|---|---|---|---|---|
| Pesquisa | Achar o que o público diz, o que o mercado promete e o que já roda | Contexto da oferta, pergunta da semana | Dossiê com fontes, frases reais e evidência rotulada | Busca na web, Firecrawl, Apify, Biblioteca de Anúncios | Concluir sem fonte; acessar área com login |
| Copy | Transformar pesquisa em promessa, lead, VSL, página e respostas | Dossiê, contexto da oferta | Peças completas com as provas pendentes marcadas | Prompts mestres de copy, skill de copywriting | Inventar prova, depoimento ou número |
| Criativos | Transformar ângulos em roteiros, prompts e briefings | Peças aprovadas, matriz de ângulos | Roteiros, prompts de imagem e vídeo, briefing para o editor | Prompts de criativos, ferramentas de vídeo | Usar rosto, voz ou marca de pessoa real sem autorização |
| Tráfego | Montar e ajustar campanhas com a economia da oferta | Criativos aprovados, cartão econômico | Plano, rascunhos pausados, lista "aguarda sim" | MCP de anúncios em modo controlado, export CSV | Ativar, mudar orçamento, lance ou público |
| Análise | Ler números e dizer o que mudou e por quê | Exports, vendas pagas, metas | Leitura semanal, gargalo, decisão proposta | GA4, planilhas, MCP de analytics em leitura | Decidir escala; "corrigir" dado escolhendo a fonte que agrada |
| Coordenador | Dividir o pedido, chamar a função certa, juntar e mostrar ao humano | Pedido do dono | Plano curto, entregas reunidas, pedidos de "sim" | CLAUDE.md, comandos, estado do projeto | Pular portão de revisão |

## Como montar
1. **Liste as tarefas da semana** e marque a função de cada uma. Tarefa sem função clara é de julgamento e fica com o humano.
2. **Escreva o contrato de cada função:** missão em uma frase, pasta de entrada, pasta de saída, formato da entrega e o que nunca faz.
3. **Dê ferramentas mínimas.** Pesquisa lê a web; copy só lê e escreve arquivos; tráfego e análise leem dados; ninguém recebe escrita em conta nas primeiras 2 semanas.
4. **Padronize o handoff** (abaixo). Toda função termina gravando o bloco em arquivo, nunca só na conversa.
5. **Fixe os portões de revisão humana** antes de ligar qualquer agente.
6. **Rode uma semana em modo assistido:** o humano lê todo handoff. Depois, só os portões.

## O handoff entre agentes
Um bloco curto, gravado na pasta de handoffs, que o próximo agente lê antes de começar:

```
HANDOFF · <de função> → <para função> · <data>
Pedido original:
Entregue: <arquivos e caminhos>
Evidências confirmadas: <FATO com fonte>
Hipóteses abertas: <o que ainda é palpite>
Decisões travadas: <o que o próximo não pode mudar>
Claims e provas pendentes:
O que aguarda sim do humano:
Próxima ação única:
```

Regras: o próximo agente não refaz o trabalho anterior, só aponta lacuna; decisão travada não muda sem nova aprovação; hipótese nunca vira fato no caminho.

## Onde fica a revisão humana
| Portão | Quando | Quem revisa | O que confere |
|---|---|---|---|
| P1 · Oferta e promessa | Antes de a copy começar | Dono | Promessa, mecanismo, preço e garantia corretos |
| P2 · Peça pronta | Antes de publicar | Dono ou gestor | Prova com fonte, avatar de IA nunca como cliente real, tom |
| P3 · Gasto | Antes de ativar campanha ou mudar orçamento, lance e público | Gestor de tráfego | Cartão econômico, stop-loss, rascunho conferido |
| P4 · Envio a clientes | Antes de disparo, template ou agente de atendimento ir ao ar | Dono | Opt-in, texto, horário, saída |
| P5 · Decisão com dado fraco | Leitura com pouco volume ou tracking com ressalva | Dono | Se decide agora ou espera mais dado |

Fora dos portões, o agente trabalha sem pedir licença: pesquisar, escrever, organizar arquivos e preparar rascunhos.

## Exemplo: curso de bolos de pote, R$ 97, com Claude Code
- **Coordenador** recebe "rodada de criativos da semana", lê o estado e chama a **pesquisa**.
- **Pesquisa** lê 300 comentários e grava 25 frases reais com fonte; handoff para copy.
- **Copy** escreve 10 hooks e 2 leads com essas frases, com 3 provas pendentes marcadas; o dono aprova os hooks (P2) e o handoff vai para criativos.
- **Criativos** transforma os hooks aprovados em 5 roteiros de UGC e briefing para o editor.
- **Tráfego** monta o conjunto de teste em rascunho pausado e lista o gasto diário (P3).
- **Análise** lê a semana na sexta e propõe uma decisão com o cálculo (P5 se o volume for baixo).

## Erros comuns
- Um "superagente" com todas as ferramentas e nenhuma pasta.
- Handoff só na conversa: na sessão seguinte ninguém sabe o que foi decidido.
- Dar escrita na conta de anúncios para "ganhar tempo".
- Revisão humana em tudo (vira gargalo) ou em nada (vira risco). Fique nos 5 portões.

## Prompt para aplicar
Preencha: operacao, tarefas_da_semana, ferramentas e quem_aprova.

```text
Você é arquiteto de operações de marketing com agentes de IA. Divida o trabalho da operação abaixo em uma equipe de agentes por função.

Operação (o que vende, canais, fase): {{operacao}}
Tarefas da semana (uma por linha, com tempo gasto): {{tarefas_da_semana}}
Ferramentas e contas disponíveis: {{ferramentas}}
Quem aprova o quê: {{quem_aprova}}

1. Classifique cada tarefa nas funções pesquisa, copy, criativos, tráfego, análise ou humano (julgamento).
2. Para cada função usada, escreva: missão em uma frase, pasta de entrada, pasta de saída, formato da entrega, ferramentas mínimas e o que nunca faz sozinha.
3. Escreva o bloco de handoff padrão e diga quem entrega para quem.
4. Marque os portões de revisão humana (oferta, peça pronta, gasto, envio a clientes, decisão com dado fraco) com quem revisa e o que confere.
5. Feche com a primeira semana em modo assistido: o que roda em cada dia e o que o humano lê.
Sem inventar números nem ferramentas; onde faltar dado, escreva [PREMISSA]. Nenhum agente ativa campanha, gasta ou envia mensagem a cliente sem aprovação humana.
```
