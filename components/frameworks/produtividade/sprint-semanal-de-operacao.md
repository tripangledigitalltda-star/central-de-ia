---
title: Sprint semanal de operação digital
description: Ritmo de uma semana para operação de tráfego, oferta e conteúdo: segunda planeja, terça e quarta produzem, quinta sobe, sexta lê os números e decide. Com quadro de tarefas, cerimônias de 15 minutos e regras de decisão para não mexer na campanha no impulso.
when: Use quando a operação vive apagando incêndio, quando os testes não terminam, quando a equipe (ou você e a IA) produz muito e aprende pouco, ou ao começar uma oferta nova.
origin: Scrum e sprints de growth adaptados para operações pequenas de direct response; versão Trip Angle
tags: [produtividade, sprint, rotina, gestão, testes]
author: Trip Angle
---
## O que é
Uma semana com começo, meio e fim. Cada sprint tem **uma meta**, **no máximo 5 compromissos** e termina com uma **decisão registrada**. O que não cabe vai para a fila (veja ICE de prioridades).

| Dia | Foco | Entrega do dia |
|---|---|---|
| Segunda | Planejar (30 min) | Meta da semana, 3 a 5 compromissos, responsáveis, critério de pronto |
| Terça | Produzir | Copies, roteiros, briefings, páginas (a IA trabalha aqui) |
| Quarta | Produzir e revisar | Criativos prontos, QA de página e tracking |
| Quinta | Subir | Campanhas e testes no ar, com nomenclatura e UTMs |
| Sexta | Ler e decidir (30 min) | Números da semana, o que escala, o que pausa, o que vira aprendizado |

Testes que precisam de mais tempo atravessam o fim de semana e são lidos na sexta seguinte. Ninguém mexe em teste no meio da janela.

## O quadro
Cinco colunas, uma linha por tarefa:

**Fila → Esta semana → Fazendo → Revisão → Pronto**

- Cada cartão tem: verbo + entrega + critério de pronto + dono. Ex.: "Gravar 3 UGCs do ângulo A2 · pronto = 3 vídeos 9:16 com legenda, aprovados na revisão · Ana".
- Limite de 2 cartões em "Fazendo" por pessoa. Terminar antes de começar.
- A IA é dona de cartões também: "Claude: 20 hooks do ângulo A2 a partir da pesquisa · pronto = lista revisada por mim".

## Cerimônias (15 minutos cada)
1. **Planejamento (segunda):** revisar a meta, puxar os itens de maior ICE, escrever o critério de pronto de cada um.
2. **Check diário (opcional, 5 min):** o que terminou, o que travou. Travou há mais de um dia? Resolver ou cortar.
3. **Leitura (sexta):** números da semana contra a meta, e as decisões pelas regras abaixo.
4. **Retrospectiva (sexta, 5 min):** uma coisa para repetir, uma para parar, uma para tentar.

## Regras de decisão da sexta
- **Escala:** o conjunto bateu a meta de custo por resultado por 3 dias ou mais, com volume mínimo combinado (ex.: 30 conversões na semana). Aumentar 20% a 30% por vez.
- **Pausa:** gastou 2 a 3 vezes o custo por resultado alvo sem resultado, ou CTR e retenção muito abaixo dos outros.
- **Ainda não sei:** volume baixo. Mantém e lê na próxima sexta. Não conta como vencedor nem perdedor.
- **Registro:** toda decisão vai para o diário de testes com o porquê. Aprendizado sem registro se perde em duas semanas.

## Exemplo de meta e compromissos
Meta da semana: "Achar 1 criativo novo com CPA abaixo de R$ 40 para substituir o vencedor que está cansando."
1. Pesquisar 30 comentários e reviews e extrair 5 ângulos novos (IA + revisão).
2. Escrever e gravar 6 criativos (3 ângulos x 2 formatos).
3. Revisar os criativos e subir em teste com orçamento igual.
4. Conferir se o evento de compra chega pelo navegador e pelo servidor sem duplicar.
5. Sexta: ler, decidir e registrar.

## Erros comuns
- Meta vaga ("melhorar as campanhas").
- Encher a semana com 15 compromissos e terminar 4.
- Mexer no teste na quarta porque "não estava indo bem".
- Pular a sexta. Sem leitura não existe sprint, existe correria.

## Prompt para aplicar
Preencha: meta, numeros_da_semana_passada, fila_de_tarefas, equipe_e_ferramentas.

```text
Você é gerente de operação de um negócio digital. Monte o sprint desta semana.

Meta da semana: {{meta}}
Números da semana passada: {{numeros_da_semana_passada}}
Fila de tarefas (com nota ICE, se houver): {{fila_de_tarefas}}
Equipe, horas disponíveis e ferramentas de IA: {{equipe_e_ferramentas}}

1. Reescreva a meta para ficar mensurável e com prazo de sexta.
2. Escolha de 3 a 5 compromissos que levam à meta. Para cada um: verbo + entrega + critério de pronto + dono (pode ser a IA) + dia.
3. Monte o quadro (Fila, Esta semana, Fazendo, Revisão, Pronto) em tabela.
4. Diga quais tarefas a IA faz sozinha, quais precisam de revisão humana e o prompt curto para cada tarefa da IA.
5. Escreva as regras de decisão da sexta com os números desta operação.
6. Liste o que fica de fora e por quê.
Sem prometer resultado; onde faltar número, use [PREMISSA].
```
