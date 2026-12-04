---
title: SOP com IA (tarefa repetida vira processo)
description: Transforma uma tarefa que você repete toda semana em procedimento escrito com entrada, passos, prompt, checagem e dono. Depois decide o nível de automação: manual com prompt, comando no Claude Code ou fluxo automático no n8n/Make.
when: Use quando uma tarefa se repete (relatório de campanha, subir criativos, responder comentários, montar página, briefing para editor), quando vai contratar ou treinar alguém, ou quando a qualidade muda conforme quem faz.
origin: Procedimentos operacionais padrão (SOP) aplicados a operações digitais com IA; versão Trip Angle
tags: [produtividade, processos, automação, sop, ia]
author: Trip Angle
---
## O que é
SOP (procedimento operacional padrão) é a receita da tarefa. Com IA, a receita ganha um passo a mais: **o prompt que faz a parte pesada** e a **checagem que garante a qualidade**.

Toda SOP tem 7 campos:

| Campo | Pergunta |
|---|---|
| Gatilho | Quando a tarefa começa? (toda segunda, cada venda, cada criativo novo) |
| Entrada | O que precisa estar na mão? (planilha, link, acesso, briefing) |
| Passos | O que fazer, na ordem, com verbo |
| Prompt | Qual pedido a IA recebe em cada passo que ela faz |
| Checagem | Como saber que está certo antes de entregar |
| Saída | O que é entregue, em que formato e para onde |
| Dono e prazo | Quem faz e até quando |

## Escada de automação
Suba um degrau por vez. Só automatize o que já funciona manualmente.

1. **Manual com checklist:** a SOP escrita. Já reduz erro.
2. **Manual com prompt fixo:** a parte pesada vai para um prompt salvo (na Central, um prompt mestre preenchido).
3. **Comando no Claude Code:** o prompt vira `/nome-do-comando`, lendo os arquivos da pasta. O instalador da Central faz isso com `--prompts`.
4. **Fluxo automático:** n8n, Make ou um agente roda no gatilho. Sempre com uma etapa de aprovação humana quando mexe em dinheiro, conta de anúncio ou envio para clientes.

## Como aplicar
1. **Grave a tarefa uma vez.** Tela gravada ou anotação de cada clique enquanto você faz.
2. **Escreva os passos com verbo** e marque quais são de julgamento (humano) e quais são de produção (IA).
3. **Escreva o prompt** de cada passo de produção com o ciclo CRIA (veja Delegar tarefa para a IA).
4. **Defina a checagem**: 3 a 7 itens binários (sim/não). Ex.: "todo anúncio tem UTM", "todo link abre a página certa".
5. **Teste com outra pessoa** (ou outra IA) seguindo só o documento. Onde ela travar, falta informação.
6. **Escolha o degrau da escada** e marque a data de revisão (a cada 30 dias ou quando a plataforma mudar).

## Exemplo: relatório semanal de campanha
- **Gatilho:** toda sexta às 10h.
- **Entrada:** exportação do Gerenciador de Anúncios (7 dias) e vendas da plataforma de checkout.
- **Passos:** 1) exportar CSV; 2) IA cruza gasto x vendas por campanha e criativo; 3) IA aplica as regras de escala e pausa; 4) humano confere as decisões; 5) enviar resumo no grupo.
- **Prompt (passo 2–3):** "Leia os dois CSVs, calcule CPA, ROAS e conversão por criativo, aplique estas regras… e devolva tabela + 5 decisões com motivo."
- **Checagem:** soma do gasto bate com o painel; vendas sem UTM listadas à parte; nenhuma decisão em conjunto com menos de 30 conversões (regra do Sprint semanal).
- **Saída:** mensagem de até 10 linhas + tabela anexa.
- **Degrau:** 3 (comando no Claude Code), subindo para 4 quando o formato estabilizar.

## Erros comuns
- Automatizar uma tarefa que ainda muda toda semana.
- SOP sem checagem: a IA erra e ninguém percebe.
- Fluxo automático que publica ou gasta dinheiro sem aprovação.
- Guardar a SOP num lugar que ninguém abre.

## Prompt para aplicar
Preencha: tarefa, como_faco_hoje, ferramentas e frequencia.

```text
Você é especialista em processos de operações digitais. Transforme a tarefa abaixo numa SOP com IA.

Tarefa: {{tarefa}}
Como eu faço hoje (passo a passo, mesmo bagunçado): {{como_faco_hoje}}
Ferramentas e acessos disponíveis: {{ferramentas}}
Frequência e volume: {{frequencia}}

Entregue:
1. A SOP com os 7 campos (gatilho, entrada, passos, prompt, checagem, saída, dono e prazo).
2. Para cada passo, marque HUMANO (julgamento) ou IA (produção) e escreva o prompt completo dos passos de IA.
3. Checklist de 3 a 7 itens binários.
4. O degrau de automação recomendado agora e o próximo, com o que precisa estar estável para subir.
5. Riscos (dinheiro, dados de clientes) e onde fica a aprovação humana.
Sem inventar ferramenta que eu não citei; se sugerir uma, diga que é sugestão e se tem plano grátis.
```
