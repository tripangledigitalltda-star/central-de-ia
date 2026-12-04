---
title: Pré-mortem de lançamento
description: Antes de começar, a equipe imagina que o lançamento já aconteceu e fracassou, escreve as causas, dá nota de probabilidade e impacto e transforma as piores em prevenção, sinal de alerta com número e data e plano de contingência com dono.
when: Use de 7 a 14 dias antes de um lançamento, de uma rodada de escala, de um funil novo ou de uma troca de checkout ou plataforma. Repita no D-1.
origin: Técnica de pré-mortem de Gary Klein (Harvard Business Review, 2007), apoiada na ideia de retrospectiva prospectiva; versão Trip Angle para lançamentos e funis digitais
tags: [planejamento, lançamento, riscos, produtividade, operação]
author: Trip Angle
---
## O que é
O pré-mortem inverte a pergunta. Em vez de "o que pode dar errado?", que todo mundo responde com otimismo, a equipe parte de um fato imaginado: **"Hoje é o dia seguinte ao fechamento do carrinho. O lançamento fracassou. Por quê?"**

Tratar o fracasso como certo libera as pessoas para dizer o que viram e não falaram, e troca a lista vaga de riscos por causas concretas, cada uma com prevenção, sinal de alerta e dono.

| Lista de riscos comum | Pré-mortem |
|---|---|
| "Pode ser que o tráfego não funcione" | "A conta foi restrita no D1 porque 3 criativos tinham claim de resultado" |
| Discutida em grupo desde o início | Escrita em silêncio antes de qualquer conversa |
| Termina na lista | Termina em prevenção, sinal com número e contingência com dono |

## Como aplicar (45 a 60 minutos)
1. **Defina o fracasso em número e data.** Ex.: "menos de 150 vendas pagas até 14/12" ou "CPA acima do break-even por 3 dias seguidos". Sem número, cada pessoa imagina um fracasso diferente.
2. **Escrita silenciosa (10 min).** Cada pessoa escreve sozinha todas as causas que conseguir. Sem conversa. Quem lidera escreve e fala por último.
3. **Rodada (15 min).** Uma causa por pessoa por vez, até esgotar. Ninguém defende nem rebate; só registra. Junte as repetidas.
4. **Varra as áreas** da tabela abaixo para achar o que ninguém lembrou.
5. **Dê as notas (5 min).** Probabilidade de 1 a 5 e impacto de 1 a 5. **Risco = P × I.**
6. **Trate as piores** (risco 12 ou mais, ou as 10 maiores notas): prevenção (o que fazemos antes), sinal de alerta (o que observamos, com número e data), contingência (o que fazemos se o sinal acender) e dono com prazo.
7. **Revise no D-1 e faça o pós-morte** depois do fechamento: quais causas aconteceram, quais sinais avisaram a tempo e o que entra no próximo pré-mortem.

## Áreas para varrer
| Área | Causas que costumam aparecer |
|---|---|
| Oferta e preço | Promessa igual à do mercado; preço sem ancoragem; bônus sem valor percebido |
| Copy e criativos | Poucos criativos para o volume; um ângulo só; claim reprovado |
| Conta de anúncios | Conta ou ativo restrito no dia; cartão recusado; limite de gasto; reprovação em massa |
| Tracking | Purchase duplicado ou zerado; UTMs perdidas no checkout |
| Páginas | Lentidão no celular; link de checkout errado; preço diferente entre página e checkout |
| Checkout | Upsell que não aparece; Pix fora do ar; aprovação de cartão baixa; plataforma instável no pico |
| WhatsApp e e-mail | Número banido por API não oficial; custo de mensagens acima do previsto; domínio sem autenticação caindo no spam |
| Produto e acesso | Área de membros sem acesso; e-mail de acesso que não chega; conteúdo incompleto |
| Suporte e reembolso | Fila sem resposta no pico; onda de pedidos de reembolso |
| Caixa | Prazo de recebimento maior que o fôlego da mídia; reembolso e chargeback acima do previsto |
| Equipe e cronograma | Dependência de uma pessoa; editor ou designer atrasado; aprovação travada |
| Fatores externos | Queda de plataforma; mudança de política ou de preço; data concorrendo com evento grande |

## Exemplo: lançamento de curso de bolos no pote
Ilustrativo. Fracasso definido: menos de 150 vendas pagas na semana de carrinho aberto, de 8 a 14/12.

| Causa | P | I | Risco | Prevenção | Sinal de alerta | Contingência | Dono |
|---|---|---|---|---|---|---|---|
| Purchase duplicado faz a Meta otimizar errado | 3 | 4 | 12 | QA de tracking no D-7 com uma rota de servidor só | Gerenciador acima do checkout em mais de 30% no D1 | Pausar a escala e corrigir a rota antes de subir orçamento | Tráfego |
| Criativos insuficientes para o volume | 4 | 3 | 12 | 15 criativos aprovados no D-5, em 4 ângulos | Frequência subindo e CTR caindo por 3 dias | Subir o lote reserva de hooks sobre os corpos vencedores | Criativos |
| Conta restrita por claim no D1 | 2 | 5 | 10 | Anúncios conferidos antes de subir; dois administradores reais com 2FA | Reprovação de 2 anúncios ou mais no D0 | Pedir revisão oficial; manter e-mail e orgânico rodando | Tráfego |
| Upsell não aparece depois do Pix | 3 | 3 | 9 | Compra de teste com Pix e cartão no D-3 | Zero upsell nas primeiras 20 vendas | Acionar o suporte da plataforma e enviar oferta por e-mail | Funil |
| Fila do suporte estoura no pico | 4 | 2 | 8 | Respostas prontas para as 10 dúvidas de acesso | Mais de 30 tickets sem resposta em 2 h | Segunda pessoa no suporte no D1 e no D7 | Operação |
| Caixa não aguenta o prazo do cartão | 2 | 4 | 8 | Conta do capital de giro feita antes | Gasto acumulado passa do limite de caixa | Segurar escala até o primeiro repasse | Dono |

Leitura: as duas causas com risco 12 ganham prevenção com prazo antes de qualquer outra tarefa da semana. As de risco 8 a 10 entram com sinal de alerta e dono.

## Erros comuns
- Abrir a discussão em voz alta antes da escrita silenciosa: a primeira opinião contamina o resto.
- Causa vaga ("o tráfego não funcionar"). Reescreva até virar algo que dá para prevenir ou observar.
- Sinal de alerta sem número ou sem data.
- Lista sem dono.
- Fazer uma vez e não revisar no D-1.
- Virar sessão de culpa. O pré-mortem fala do plano, não das pessoas.

## Prompt para aplicar
Preencha: lancamento, meta_e_data, equipe, cronograma e ferramentas.

```text
Você é gerente de operações de lançamentos digitais. Conduza um pré-mortem do lançamento abaixo.

Lançamento (oferta, preço, funil, canais): {{lancamento}}
Fracasso definido (número e data): {{meta_e_data}}
Equipe e responsabilidades: {{equipe}}
Cronograma até o fechamento: {{cronograma}}
Ferramentas e plataformas (anúncios, páginas, checkout, WhatsApp, e-mail, área de membros): {{ferramentas}}

1. Escreva a frase de partida: "Hoje é o dia seguinte ao fechamento. O lançamento fracassou."
2. Liste pelo menos 20 causas concretas, varrendo oferta, copy e criativos, conta de anúncios, tracking, páginas, checkout, WhatsApp e e-mail, produto e acesso, suporte, caixa, equipe e fatores externos.
3. Dê nota de probabilidade (1 a 5) e impacto (1 a 5) e calcule risco = P × I.
4. Para as 10 maiores: prevenção, sinal de alerta com número e data, contingência e dono.
5. Feche com as 3 ações de prevenção que entram nesta semana e o que revisar no D-1.
Não invente números da operação: onde faltar dado, escreva [PREMISSA] e diga como conferir.
```
