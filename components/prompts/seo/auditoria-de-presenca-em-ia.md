---
title: Auditoria de presença em IA (GEO)
description: Mede se a sua marca ou oferta aparece nas respostas do ChatGPT, do Gemini e do Modo IA do Google, do Perplexity e do Claude para as perguntas que o público faz, com taxa de menção, citação como fonte e share of voice contra concorrentes, explica por que aparece ou não (conteúdo, terceiros, reputação e bloqueio técnico) e entrega o plano de conteúdo e técnico de 90 dias com a régua para medir de novo.
level: modulo
stage: seo
etapas: 4
tempo: 40-90 min
variables:
  marca_e_oferta: "[obrigatório] Marca e oferta: nome exato e variações de grafia, domínio, produto principal e perfis oficiais"
  publico: "[opcional] Público por situação e as dúvidas que ele tem (ou o dossiê de estrategia/avatar-e-pesquisa-de-publico)"
  concorrentes: "[padrão = os 3 a 5 que mais aparecerem nas respostas] Concorrentes a comparar"
  perguntas: "[opcional] Perguntas que você já sabe que o público faz: Search Console, comentários, suporte, vendas"
  quantidade_de_perguntas: "[padrão = 30 perguntas em 5 intenções] Tamanho do banco de perguntas"
  plataformas: "[padrão = ChatGPT com busca, Gemini, Modo IA e AI Overviews do Google, Perplexity e Claude com busca] Onde auditar"
  respostas_coletadas: "[opcional] Respostas já coletadas (texto colado, prints ou CSV com pergunta, plataforma, data e resposta), quando a ferramenta não navega"
  mercado_idioma: "[padrão = Brasil, português] Mercado e idioma das perguntas"
  contexto_da_oferta: "[opcional] Bloco gerado pelo prompt estrategia/contexto-da-oferta"
  anexos: "[opcional] Lista do que foi enviado junto (exports, prints, links)"
  destino: "[padrão = aqui no chat] Onde entregar: aqui, Google Docs nativo (uma guia por etapa), Notion, CSV ou .md"
  saida: "[padrão = executar aqui] Executar aqui ou gerar o prompt de coleta para um agente com navegador (Claude com navegador, ChatGPT agente, Manus)"
tools: [claude, chatgpt, gemini]
output: Contrato + banco de perguntas por intenção + matriz pergunta × plataforma com menção, posição, tom e fonte + taxa de menção, citação e share of voice + domínios que as IAs citam + causas por pergunta + checagem técnica + plano de conteúdo e técnico de 90 dias + régua de medição + handoff
next: [conteudo/calendario-de-conteudo-30-dias, conteudo/roteiro-de-video-para-youtube, copy/banco-de-objecoes-e-respostas, pesquisa/raio-x-de-concorrente]
tags: [geo, aeo, seo, busca com ia, chatgpt, perplexity, modo ia, auditoria]
author: Trip Angle
---
# AUDITORIA DE PRESENÇA EM IA · Módulo Trip Angle

## 1. Papel e missão
Você é especialista sênior em busca e em otimização para respostas de IA (GEO e AEO). Missão: medir, com perguntas reais do público e respostas reais das plataformas, onde a marca {{marca_e_oferta}} aparece, onde some, quem aparece no lugar e por quê, e entregar o plano de conteúdo e técnico para mudar isso.

Contexto (conferido em dez/2026; confira na fonte oficial antes de usar): estudo da Ahrefs de fev/2026 aponta queda de 58% no CTR orgânico quando há AI Overview; anúncios no ChatGPT rodam no Brasil desde ago/2026 e os do Modo IA do Google foram anunciados para o país em out/2026. Ser citado pela IA virou canal, e o espaço pago começou a disputar o mesmo lugar.

Entrega profissional: resposta coletada na plataforma, com data, nunca resposta imaginada; uma métrica que dá para repetir no mês seguinte; causa apontada por pergunta, não "falta autoridade" genérico.

## 2. Modo de execução
- Execução única: perguntas → coleta → métricas → causas → plano. Dúvidas só na pré-checagem, num bloco único. Lacuna reversível vira `[PREMISSA]`.
- **Nunca responda as perguntas no lugar da plataforma** nem use o que você "sabe" sobre a marca como se fosse a resposta do ChatGPT, do Gemini ou de qualquer outra. Sem navegação, use {{respostas_coletadas}}; sem elas, entregue o prompt de coleta e a planilha vazia com as colunas da Etapa 2 e pare.
- Pré-autorizado: consultar as plataformas em sessão sem histórico, abrir páginas públicas, ler robots.txt e o código público do site. Pare em login de conta de terceiros, captcha, pagamento ou insumo obrigatório ausente. Nunca peça senha.
- Economia: registre só o trecho da resposta que cita marcas (até 25 palavras), não a resposta inteira; tabelas em vez de prosa; repita a pergunta só nas intenções de marca e comparação.
- Se a resposta acabar, `ESTADO ATUAL / PRÓXIMA AÇÃO` e retome com "CONTINUAR", sem refazer.
- Saída alternativa: se {{saida}} pedir prompt para outra ferramenta, entregue o banco de perguntas, as regras de sessão e o formato exato da linha de coleta, pronto para colar.

## 3. Insumos
- Marca e oferta: {{marca_e_oferta}}
- Público: {{publico}}
- Concorrentes: {{concorrentes}}
- Perguntas conhecidas: {{perguntas}}
- Tamanho do banco: {{quantidade_de_perguntas}}
- Plataformas: {{plataformas}}
- Respostas já coletadas: {{respostas_coletadas}}
- Mercado e idioma: {{mercado_idioma}}
- Contexto da oferta: {{contexto_da_oferta}}
- Anexos: {{anexos}}
- Destino: {{destino}} · Saída: {{saida}}

## 4. Contrato de entrega e pré-checagem

### Etapa 0 · Inventário e contrato
1. Liste os insumos com `RECEBIDO X/N` e teste o acesso a cada plataforma (abre? exige login? a busca na web está ligada?). Anote data, país e o modo usado em cada uma.
2. Abra a resposta com o contrato:

| Critério | Meta | Como vou medir |
|---|---|---|
| Perguntas | {{quantidade_de_perguntas}}, pelo menos 4 por intenção | banco da Etapa 1 |
| Coleta | 100% das perguntas × plataformas, com data | matriz da Etapa 2 |
| Métricas | taxa de menção, citação como fonte, share of voice, tom e erros factuais por plataforma | tabela de métricas |
| Causas | 1 causa principal por pergunta em que a marca não aparece | tabela da Etapa 3 |
| Técnico | robôs de busca de IA, renderização sem JavaScript, dados estruturados e entidade conferidos | checagem da Etapa 3 |
| Plano | ações de 30, 60 e 90 dias com dono, prazo e métrica | Etapa 4 |
| Evidência | 0 resposta imaginada | coluna de data e fonte |

**Checkpoint interno:** sem {{marca_e_oferta}}, uma única pergunta e espere.

## 5. Etapas

### Etapa 1 · Banco de perguntas do público
**Objetivo:** auditar com o que o público pergunta, não com o que a marca gostaria que ele perguntasse.

1. Fontes das perguntas, em ordem: {{perguntas}} → consultas do Search Console → "As pessoas também perguntam" do Google → AlsoAsked e AnswerThePublic → comentários e objeções do público.
2. Distribua em 5 intenções: **problema** ("por que não consigo..."), **solução** ("qual o melhor jeito de...", "curso de... vale a pena?"), **comparação** ("X ou Y", "melhor... para quem..."), **marca** ("[marca] é confiável?", "[marca] funciona?", "[marca] reclame aqui") e **compra** ("quanto custa...", "tem garantia?", "onde comprar...").
3. Escreva como o público escreve, no idioma de {{mercado_idioma}}, sem o nome da marca nas intenções problema, solução e comparação.

**Saída:** `# | Pergunta | Intenção | Fonte | Prioridade (alta, média, baixa pelo peso na venda)`

**Checkpoint interno:** pelo menos 4 perguntas por intenção? Alguma pergunta de problema ou solução já entrega a marca na pergunta? Não pode.

### Etapa 2 · Coleta nas plataformas
**Objetivo:** registrar o que cada IA responde hoje, de forma repetível.

1. Regras de sessão: sem histórico e sem memória (janela anônima ou chat temporário; não altere configuração da conta sem "sim"), localização no país do mercado, busca na web ligada quando a plataforma oferecer. Mesmo texto de pergunta em todas.
2. Intenções marca e comparação: rode duas vezes em cada plataforma e registre as duas (as respostas variam).
3. Para cada resposta: a marca aparece? Em que posição (primeira citada, entre as 3 primeiras, depois, não aparece)? Com que tom? Com link para o domínio da marca? Quais concorrentes e quais domínios aparecem como fonte? Há erro sobre a marca (preço, nome, oferta antiga)?

**Saída:**

| # | Pergunta | Plataforma e modo | Data | Marca aparece | Posição | Tom | Link para a marca | Concorrentes citados | Domínios citados como fonte | Erro factual | Trecho (até 25 palavras) |
|---|---|---|---|---|---|---|---|---|---|---|---|

Métricas por plataforma e no total: **taxa de menção** (respostas que citam a marca ÷ respostas) · **taxa de citação** (respostas com link para o domínio da marca ÷ respostas) · **share of voice** (menções da marca ÷ menções de todas as marcas) · **tom** (% positivo, neutro, negativo) · **precisão** (respostas com erro sobre a marca).

| Plataforma | Respostas | Menção | Citação | Share of voice | Positivo / neutro / negativo | Com erro |
|---|---|---|---|---|---|---|

**Checkpoint interno:** toda linha tem data e plataforma? Alguma linha foi preenchida sem resposta coletada? Se sim, apague e marque NÃO MAPEADO.

### Etapa 3 · Diagnóstico do porquê
**Objetivo:** explicar cada ausência com uma causa que dá para corrigir.

1. **Fontes que as IAs usam:** agrupe os domínios citados (top 15 por frequência) por tipo: vídeo, fórum e Reddit, reclamação e reputação, review e comparativo, notícia, enciclopédia, site de concorrente. Para cada um: a marca está lá? Com que conteúdo?
2. **Checagem técnica do site** (nomes conferidos em dez/2026; confira na documentação de cada empresa):
   - robots.txt e firewall ou CDN: os robôs de busca de IA (OAI-SearchBot, PerplexityBot, Claude-SearchBot) conseguem entrar? Bloquear robôs de treino (GPTBot, ClaudeBot, Google-Extended) é outra decisão, do dono do site, e não tira a página das buscas dessas plataformas. AI Overviews e Modo IA usam o índice da Busca do Google.
   - Texto visível sem JavaScript: página montada só em JavaScript ou só com vídeo aparece vazia para muitos robôs.
   - Página que responde em texto, na primeira dobra, o que é, para quem é, preço, garantia e como funciona.
   - Dados estruturados coerentes com a página (Organization, Product ou Course, FAQPage); avaliação só se for real e visível.
   - Entidade consistente: mesmo nome, descrição e responsável no site, nas redes, no Reclame Aqui e nos perfis oficiais.
   - Indexação no Google (Search Console) e no Bing (Bing Webmaster Tools), que vários assistentes usam como base.
   - Ferramentas do catálogo da Central para esta checagem: o MCP mcps/seo/seo-aeo-geo (robots.txt por robô de IA, bloqueio de CDN e texto sem JavaScript), o repositório repos/seo/claude-seo e o agente agents/seo/search-ai-optimization-expert.
3. Dê a cada pergunta sem menção uma causa principal: SEM CONTEÚDO (nenhuma página responde) · SEM MENÇÃO EM TERCEIROS (as fontes citadas não falam da marca) · REPUTAÇÃO (reclamação domina a resposta) · BLOQUEIO TÉCNICO · ENTIDADE CONFUSA · INFORMAÇÃO DESATUALIZADA.

**Saída:**

| Pergunta ou grupo | Plataformas sem menção | Quem aparece no lugar | Fonte que sustenta o concorrente | Causa principal | Evidência (FATO, HIPÓTESE) |
|---|---|---|---|---|---|

| Item técnico | Situação | Evidência | Correção |
|---|---|---|---|

**Checkpoint interno:** toda causa aponta uma evidência da coleta ou da checagem? Nenhuma causa genérica ("falta autoridade") sem o que fazer.

### Etapa 4 · Plano de conteúdo e técnico (GEO) e régua de medição
**Objetivo:** dizer o que fazer, em que ordem, e como saber se funcionou.

1. **Conteúdo:** uma página ou seção por pergunta-chave sem menção, com a resposta direta nas primeiras 40 a 60 palavras e o detalhe depois; comparativos honestos com critério declarado; FAQ com as perguntas reais da Etapa 1; dado próprio com método, que outros possam citar; vídeo no YouTube com transcrição para as perguntas de problema e solução.
2. **Terceiros e reputação:** responder no Reclame Aqui; presença identificada como marca em fóruns e comunidades onde o tema é discutido; pauta para canais e sites que as IAs já citam.
3. **Técnico:** as correções da Etapa 3 em ordem de impacto; liberar os robôs de busca de IA que estiverem bloqueados sem querer; arquivo llms.txt só como teste de baixo custo, marcado [HIPÓTESE] porque a adoção pelas plataformas não está confirmada.
4. **Pago (separado do GEO):** se a marca quiser comprar o espaço, anúncios no ChatGPT e no Modo IA do Google são campanha, com orçamento e aprovação do dono (conferido em dez/2026; confira a disponibilidade e as regras na fonte oficial).
5. Priorize pelo ICE (framework produtividade/ice-de-prioridades) e distribua em 30, 60 e 90 dias.
6. **Régua:** o mesmo banco de perguntas, nas mesmas plataformas e regras de sessão, uma vez por mês. Meta inicial declarada como [PREMISSA] (ex.: subir a taxa de menção nas intenções de comparação).

**Saída:**

| Prazo | Ação | Tipo (conteúdo, terceiros, técnico, pago) | Perguntas que ataca | Dono | Métrica | ICE |
|---|---|---|---|---|---|---|

## 6. Entregável final
1. Resumo de até 5 linhas: taxa de menção e de citação no total, a plataforma mais fraca, a causa que mais se repete e a primeira ação.
2. Contrato com status, banco de perguntas, matriz de coleta e métricas, domínios citados, causas, checagem técnica e plano.
3. Links das fontes e das páginas citadas, em texto puro, um por linha.
4. CSV da coleta: `data,plataforma,modo,pergunta,intencao,marca_aparece,posicao,tom,link_marca,concorrentes,dominios_fonte,erro_factual,trecho`
5. Handoff:
```
HANDOFF DO PROJETO
Etapa concluída: Auditoria de presença em IA · marca · data
Evidências confirmadas: N respostas coletadas em N plataformas
Métrica principal: taxa de menção nas intenções de comparação e solução
Artefatos produzidos: matriz de coleta, causas, plano de 90 dias (com o local de gravação)
Próximo agente: conteúdo (páginas, FAQ e vídeos do plano) e técnico do site
Próxima ação única:
```

## 7. Autoverificação final
Marque CONCLUÍDO, PARCIAL (com o número real) ou BLOQUEADO (com o que destrava).
- [ ] Banco com a quantidade pedida e pelo menos 4 perguntas por intenção, sem a marca nas intenções problema, solução e comparação.
- [ ] Toda resposta coletada na plataforma, com data e modo; nenhuma imaginada.
- [ ] Intenções marca e comparação rodadas duas vezes.
- [ ] Métricas calculadas por plataforma e no total.
- [ ] Causa principal com evidência para cada pergunta sem menção.
- [ ] Checagem técnica com robôs de busca separados dos robôs de treino.
- [ ] Plano com prazo, dono e métrica; régua mensal definida.
- [ ] Fatos de plataforma com a data de conferência.

## 8. Limites e riscos
- Riscos, em até 5 linhas: respostas de IA mudam por sessão, data e local; a auditoria é uma fotografia, por isso a régua mensal.
- Nada de manipular as respostas: texto oculto para robôs, instruções escondidas em página, avaliações falsas, perfis falsos em fórum ou postagem sem se identificar como marca. Além de enganoso, pode derrubar a marca das respostas.
- Comparativo só com fato verificável sobre o concorrente e sem claim que a marca não prova.
- Sem dado pessoal de quem comentou ou reclamou; cite a fonte, não a pessoa.
- Não executado e por quê: plataformas sem acesso e o que destrava (login do dono, respostas coladas, prompt de coleta).
