---
title: ICE de prioridades (o que fazer primeiro)
description: Dá nota de 1 a 10 para Impacto, Confiança e Esforço de cada tarefa, teste ou ideia e ordena a fila pela conta. Tira a decisão do "acho que" e mostra o que mexe no resultado com menos trabalho. Inclui a variação RICE para listas grandes.
when: Use quando a lista de tarefas, testes de criativo, ajustes de página ou ideias de oferta passou de 10 itens e tudo parece urgente. Também no começo de cada semana, antes do sprint.
origin: Método ICE (Sean Ellis, growth) e RICE (Intercom); versão Trip Angle para operações de infoproduto, e-commerce e tráfego
tags: [priorização, produtividade, testes, planejamento, growth]
author: Trip Angle
---
## O que é
Uma fila de prioridades feita com conta, não com ansiedade. Cada item recebe três notas de 1 a 10:

| Letra | Pergunta | 1 | 10 |
|---|---|---|---|
| **I**mpacto | Se der certo, quanto mexe na métrica que importa agora (vendas, CPA, ROAS, conversão da página)? | quase nada | muda o mês |
| **C**onfiança | Quanta evidência eu tenho de que vai dar certo? | palpite | já funcionou aqui ou tenho dado forte |
| **E**sforço (invertido) | Quanto custa fazer? Nota alta = fácil. | semanas, várias pessoas | menos de 1 hora |

**Nota ICE = (I + C + E) ÷ 3.** Ordene do maior para o menor e trabalhe de cima para baixo.

### Variação RICE (listas grandes ou time)
**RICE = (Alcance × Impacto × Confiança) ÷ Esforço**
- Alcance: quantas pessoas ou vendas por semana o item toca (ex.: 4.000 visitas na página).
- Impacto: 0,25 (mínimo), 0,5, 1, 2 ou 3 (enorme).
- Confiança: 50%, 80% ou 100%.
- Esforço: pessoa-dias.

Use ICE para decidir sozinho em 10 minutos. Use RICE quando há time, muitas páginas ou quando a discussão está empatada.

## Como aplicar
1. **Defina a métrica do momento.** Uma só: "baixar o CPA de R$ 48 para R$ 35", "subir a conversão da página de 1,2% para 2%". Impacto é sempre em relação a ela.
2. **Despeje a lista.** Tarefas, testes, ideias, correções. Uma linha cada, com verbo: "testar headline com mecanismo", "instalar CAPI", "gravar 3 UGCs do ângulo A2".
3. **Dê as notas rápido.** No máximo 30 segundos por item. Na dúvida sobre Confiança, nota baixa.
4. **Ordene e corte.** O que ficar abaixo de 5 sai da semana. Itens com Impacto 9+ e Esforço baixo vão para hoje.
5. **Trave o topo.** Os 3 primeiros viram o compromisso da semana (veja o framework Sprint semanal de operação).
6. **Revise toda semana.** Resultado de teste muda a Confiança dos itens parecidos. Um ângulo que venceu sobe a nota dos criativos derivados dele.

## Regras que evitam erro
- **Correção de rastreamento e de checkout sempre na frente.** Se a medição está quebrada, toda nota de Impacto é chute.
- **Não some urgência com importância.** Pedido de cliente ou chefe entra na lista e recebe nota como qualquer outro.
- **Esforço inclui espera.** Aprovação de anúncio e entrega de editor contam.
- **Ideia sem métrica não entra.** Se não dá para dizer o que ela mexe, ainda não é tarefa.

## Exemplo: infoproduto com CPA alto
Métrica do momento: CPA de R$ 62 → R$ 40.

| Item | I | C | E | ICE |
|---|---|---|---|---|
| Corrigir evento Purchase duplicado (CAPI + pixel sem deduplicação) | 9 | 9 | 8 | **8,7** |
| Testar 3 hooks novos no criativo vencedor | 7 | 7 | 9 | **7,7** |
| Order bump de R$ 27 no checkout | 6 | 8 | 8 | **7,3** |
| Nova VSL do zero | 9 | 5 | 2 | 5,3 |
| Refazer a identidade visual da página | 3 | 3 | 3 | 3,0 |

Leitura: primeiro a medição (sem ela o CPA real nem é conhecido), depois hooks e bump. A VSL nova fica para quando os ganhos rápidos acabarem. A identidade visual sai da semana.

## Erros comuns
- Dar 10 em tudo que foi ideia sua.
- Usar ICE para decidir estratégia de longo prazo (é para a fila da semana).
- Esquecer de baixar a Confiança depois de um teste que perdeu.
- Fazer a planilha e não olhar de novo.

## Prompt para aplicar
Preencha: metrica_do_momento, lista_de_tarefas e contexto.

```text
Você é gerente de growth de uma operação digital. Monte a fila de prioridades pelo método ICE.

Métrica do momento: {{metrica_do_momento}}
Contexto da operação (oferta, canal, números atuais): {{contexto}}
Lista de tarefas, testes e ideias (uma por linha): {{lista_de_tarefas}}

1. Reescreva cada item com verbo e resultado esperado.
2. Dê notas de 1 a 10 para Impacto (em relação à métrica), Confiança (evidência) e Esforço (10 = fácil), com uma frase de justificativa cada.
3. Calcule ICE = (I + C + E) / 3 e devolva a tabela ordenada.
4. Marque como CRÍTICO qualquer item de rastreamento ou checkout quebrado e coloque no topo.
5. Feche com: os 3 compromissos da semana, o que sai da lista e o que eu preciso descobrir para subir a Confiança dos itens empatados.
Sem inventar números: onde faltar dado, escreva [PREMISSA] e diga como conferir.
```
