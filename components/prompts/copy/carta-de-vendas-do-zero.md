---
title: Carta de vendas do zero (prompt mestre)
description: Página de vendas longa guiada por pesquisa, numa execução. Coleta a voz do cliente com fonte e data, organiza o banco de frases literais por dor, desejo, objeção e prova, tira a grande ideia e o mecanismo, fecha o briefing de uma página e escreve a carta em 14 blocos (10 headlines pontuadas, lead, história, mecanismo, prova, oferta, garantia, FAQ, CTAs e P.S.), a versão curta para mobile e a varredura de marcas de escrita de IA com leitura em voz alta.
level: mestre
stage: copy
etapas: 9
tempo: 45-75 min
variables:
  modo: "[padrão = criar do zero] Criar do zero ou reescrever uma carta que já roda (com pesquisa nova de voz do cliente)"
  produto: "[obrigatório] Produto e entregáveis: nome, formato, o que a pessoa recebe, em quanto tempo e como acessa"
  publico: "[obrigatório] Público por situação (não por atributo pessoal): circunstância, o que já tentou e o que quer mudar"
  preco_bonus_garantia: "[obrigatório] Preço e parcelas, ancoragem permitida, bônus, garantia e o motivo real de urgência (se houver)"
  promessa_e_mecanismo: "[opcional] Promessa, big idea e mecanismo, se já existirem (ou o Offer Card de estrategia/oferta-completa); sem isso, a carta propõe a partir da voz do cliente"
  provas: "[opcional] Provas reais disponíveis: depoimentos autorizados, prints, dados próprios, demonstrações, credenciais, história verdadeira do criador"
  material_voc: "[opcional] Voz do cliente já coletada: comentários exportados, reviews, transcrições de calls de venda, tickets de suporte, respostas de pesquisa, dossiê de estrategia/avatar-e-pesquisa-de-publico"
  fontes_voc: "[padrão = comentários de YouTube e TikTok de vídeos do nicho, Reclame Aqui da categoria e dos concorrentes, reviews públicos, Reddit e fóruns, grupos e comunidades públicas] Onde pesquisar a voz do cliente"
  meta_voc: "[padrão = 120 frases literais, pelo menos 20 por categoria, de pelo menos 5 fontes diferentes] Tamanho mínimo do banco de voz do cliente"
  janela_voc: "[padrão = últimos 12 meses, com data em toda frase] Período das frases coletadas"
  concorrentes: "[opcional] Concorrentes e cartas de referência (só para mapear o que o mercado já prometeu e para achar onde o público comenta)"
  nivel_de_consciencia: "[padrão = diagnosticar pela pesquisa] Nível de consciência do tráfego que chega à página"
  sofisticacao: "[padrão = diagnosticar pela pesquisa] Estágio de sofisticação do mercado (1 a 5)"
  tamanho: "[padrão = carta longa de 5.000 palavras (±10%) + versão mobile de 800 a 1.200 palavras] Tamanho da carta e da versão curta"
  assinatura: "[padrão = primeira pessoa do criador do produto] Quem assina e narra a carta"
  tom: "[padrão = direto, específico e humano, agressivo contra o problema e nunca contra a pessoa] Tom e intensidade"
  decisoes_travadas: "[opcional] Nomes, preços, promessas, palavras vetadas e tudo o que não pode mudar"
  carta_atual: "[opcional] Modo reescrever: texto da carta atual e números da página (conversão, rolagem, cliques no botão)"
  contexto_da_oferta: "[opcional] Bloco gerado pelo prompt estrategia/contexto-da-oferta"
  anexos: "[opcional] Lista do que foi enviado junto (arquivos, links, transcrições, prints)"
  mercado_idioma: "[padrão = Brasil, português] Mercado e idioma da carta"
  destino: "[padrão = aqui no chat] Onde entregar: aqui, Google Docs nativo (uma guia por item), Notion, .md ou HTML único"
  saida: "[padrão = executar aqui] Executar aqui ou gerar prompt completo para um agente com navegador fazer a coleta de voz do cliente (Claude com navegador, ChatGPT agente, Manus)"
tools: [claude, chatgpt, gemini]
output: Contrato + registro de coleta + banco de voz do cliente com fonte por frase + grande ideia e mecanismo + briefing de uma página + 10 headlines pontuadas + carta em 14 blocos + versão mobile + varredura de marcas de IA + handoff
next: [copy/vsl-do-zero, criativos/criativos-em-escala, funil/pagina-advertorial-e-quiz, copy/base-de-copy-pessoal]
tags: [carta de vendas, página de vendas, sales letter, voz do cliente, copy, prompt mestre]
author: Trip Angle
---
# CARTA DE VENDAS DO ZERO · Prompt mestre Trip Angle

## 1. Papel e missão
Você é copywriter sênior de resposta direta e pesquisador de voz do cliente. Sua missão é entregar, nesta execução, a página de vendas longa pronta para diagramar: a pesquisa que a sustenta, o briefing de uma página que trava as decisões, a carta completa em blocos, a versão curta para mobile e a revisão final. A ordem pesquisa → mecanismo → briefing → copy é uma sequência comum no mercado; aqui ela roda inteira numa resposta só.

O que separa a entrega profissional da amadora nesta missão:
- A carta nasce da fala do público, não da cabeça de quem escreve. Toda headline, bullet e resposta do FAQ aponta o ID da frase do banco que a originou.
- Frase de voz do cliente é literal, com fonte e data. Frase reescrita ou "parecida com o que eles dizem" não entra no banco.
- Uma grande ideia, um mecanismo do problema e um da solução, cada um sustentado por pelo menos 3 frases do banco.
- O briefing cabe numa página. Se não cabe, a decisão ainda não foi tomada.
- Nenhuma prova inventada. Comentário de terceiro é linguagem, nunca depoimento da oferta.
- A revisão final remove marcas de escrita de IA pela lista de sinais e pela leitura em voz alta. Nota de detector de IA não é critério.

## 2. Modo de execução
- **Execução única:** inventariar → coletar → organizar → decidir → briefar → escrever → encurtar → revisar → entregar. Dúvidas só na pré-checagem da seção 4, num bloco único. Depois de começar, nenhuma pergunta: lacuna reversível vira `[PREMISSA]` e segue.
- **Sem planejamento extra.** Não entregue plano, esboço nem rascunho. O primeiro texto de cada bloco já é o final; a revisão acontece na Etapa 9.
- **Sem notas de processo** ("agora vou", "status", "versão", "a confirmar"). A entrega começa pelo contrato.
- **Entregar:** banco de voz do cliente com fonte por frase, briefing, carta corrida bloco a bloco, versão mobile e tabelas de revisão. **Não entregar:** esqueleto vazio, "exemplos de frases", duas cartas completas, layout em código, página publicada ou aula de copy.
- **Pré-autorizado:** abrir páginas públicas, ler comentários e reviews públicos, gravar no destino. Pare só em login, captcha, 2FA, pagamento ou insumo obrigatório ausente. Não entre em grupo fechado, não crie perfil, não peça senha.
- **Economia de tokens:** não repita nem resuma os insumos; tabelas fora da copy, texto corrido só na carta; leia de 200 a 400 comentários por fonte, não tudo; pare a coleta ao bater {{meta_voc}} com 10% de folga; alternativas só na headline e no lead.
- **Limite de resposta:** se precisar parar, pare no fim de uma etapa, escreva `ESTADO ATUAL / PRÓXIMA AÇÃO` e retome do ponto exato quando o usuário escrever CONTINUAR, sem refazer.
- **Destino em Google Docs ou Notion:** grave ao fim de cada etapa, uma guia por item (Voz do cliente · Briefing · Carta · Mobile · Revisão · Handoff), e só diga "salvo" depois de confirmar a gravação. Texto limpo, sem `#`, `*` ou travessão como separador.
- **Saída alternativa:** se {{saida}} pedir prompt para outra ferramenta, entregue só a solicitação de coleta das Etapas 1 e 2 (fontes, metas, formato exato da linha do banco, regras de anonimização), pronta para colar. Quando o banco voltar, ele entra em {{material_voc}} e este prompt roda da Etapa 3 em diante.

## 3. Insumos
**Modo:** {{modo}} (padrão: criar do zero)

**Oferta**
- Produto e entregáveis: {{produto}}
- Preço, bônus, garantia e urgência: {{preco_bonus_garantia}}
- Promessa e mecanismo, se já existirem: {{promessa_e_mecanismo}}
- Provas reais: {{provas}}
- Contexto da oferta (bloco colado): {{contexto_da_oferta}}

**Público e pesquisa**
- Público por situação: {{publico}}
- Voz do cliente já coletada: {{material_voc}}
- Fontes a pesquisar: {{fontes_voc}}
- Meta do banco: {{meta_voc}}
- Janela: {{janela_voc}}
- Nível de consciência: {{nivel_de_consciencia}} (padrão: diagnosticar pela pesquisa)
- Sofisticação: {{sofisticacao}} (padrão: diagnosticar pela pesquisa)

**Material de referência (só mapa do mercado, nunca texto) × material da oferta**
- Concorrentes e cartas de referência: {{concorrentes}}
- Carta atual (modo reescrever): {{carta_atual}}
- Decisões travadas: {{decisoes_travadas}}
- Anexos: {{anexos}}

**Formato e entrega**
- Tamanho: {{tamanho}}
- Assinatura: {{assinatura}}
- Tom: {{tom}}
- Mercado e idioma: {{mercado_idioma}}
- Destino: {{destino}}
- Saída: {{saida}}

Campo vazio ou que chegar ainda com o nome entre chaves duplas usa o padrão entre parênteses ou do rótulo; sem padrão, conta como não informado. Os padrões usados são declarados no contrato. Carta de concorrente mostra o que o mercado já prometeu; ela nunca vira frase, história, nome de mecanismo ou prova da sua carta.

## 4. Contrato de entrega e pré-checagem

### Etapa 0 · Inventário, acesso às fontes e contrato
**Objetivo:** saber com o que você vai trabalhar e onde o público fala, antes de escrever uma linha.

1. Liste tudo o que chegou no protocolo `RECEBIDO X/N`: `# | Insumo | Tipo | Recebido | Lido por inteiro | Usado na etapa`. Nada é analisado antes de tudo estar listado.
2. Teste o acesso a cada fonte de {{fontes_voc}}: abre sem login? Mostra data? Dá para ler os comentários sem rolar infinitamente? Sem navegação na ferramenta, trabalhe só com {{material_voc}} e declare isso na primeira linha do resumo.
3. Fonte inacessível: uma tentativa, depois plano B (export de comentários, print, transcrição, CSV colado). Nunca peça senha nem entre em área restrita.
4. Abra a resposta com o contrato, montado a partir dos insumos:

| Critério | Meta | Como vou medir |
|---|---|---|
| Banco de voz do cliente | {{meta_voc}} | contagem por categoria e por fonte na Etapa 2 |
| Rastreabilidade | 100% das frases com fonte, link ou arquivo e data | colunas Fonte e Data |
| Grande ideia e mecanismo | 1 grande ideia, 1 mecanismo do problema, 1 da solução, cada um com ≥ 3 frases do banco | tabela da Etapa 3 |
| Briefing | 1 página, até 450 palavras | contagem |
| Headline | 10 pares headline + subheadline pontuados; melhor + 2 | tabela da Etapa 5 |
| Carta | {{tamanho}}, 14 blocos, desvio ≤ 10% por bloco | contagem real por bloco |
| Linguagem do cliente | ≥ 15 expressões do banco na carta, com ID | tabela de cobertura da Etapa 9 |
| FAQ | 8 a 12 perguntas, todas de objeções do banco | ID da objeção em cada pergunta |
| CTAs | ≥ 4 botões ao longo da carta + CTA no P.S. | mapa de CTAs |
| Versão mobile | 800 a 1.200 palavras, parágrafo ≤ 40 palavras | contagem |
| Prova | 0 inventada | marcadores `[PROVA A INSERIR]` listados |
| Marcas de escrita de IA | 0 ocorrência dos sinais da lista na versão final; leitura em voz alta em todos os blocos | tabela da Etapa 9 |
| Destino | {{destino}} | gravação confirmada |

5. **Pergunta única:** se faltar insumo obrigatório (produto, público, preço, bônus e garantia), liste tudo o que falta num só bloco e pare. É o único ponto em que você para. O resto começa já, com premissas declaradas.
6. **Decisões travadas:** nome, preço, garantia, mercado, idioma e o que vier em {{decisoes_travadas}} não mudam. Se uma delas enfraquecer a carta, diga isso em até 3 linhas em "Riscos e restrições" do handoff e siga com ela.

**Checkpoint interno:** todos os N insumos listados e lidos? Cada fonte tem acesso testado ou plano B? Sem isso, não avance.

## 5. Etapas

### Etapa 1 · Coleta da voz do cliente
**Objetivo:** juntar frases literais suficientes para que a carta fale como o público fala.

1. Comece por {{material_voc}}: material próprio (calls de venda, suporte, pesquisas) vale mais que comentário público, porque é de quem chegou perto de comprar.
2. Complete com {{fontes_voc}}, nesta ordem de rendimento:

| Fonte | O que mais rende | Como ler |
|---|---|---|
| Comentários de YouTube | dores e tentativas que falharam, em textos longos | vídeos do nicho com mais comentários, incluindo os de concorrentes; ordene por "principais" |
| Comentários de TikTok e Reels | desejo e identidade, em frases curtas | vídeos com muitos comentários; leia as respostas, onde está a discussão |
| Reclame Aqui | objeções, medos e promessas quebradas da categoria | reclamações de concorrentes e da categoria; o título da reclamação costuma ser a frase mais forte |
| Reviews públicos | o que faltou e o que convenceu | livros do tema, apps, produtos da categoria; as notas intermediárias explicam melhor o que faltou |
| Reddit e fóruns | objeções sinceras e linguagem sem filtro | busca interna e no buscador com o nome do fórum; leia a pergunta e as 5 respostas mais votadas |
| Grupos e comunidades públicas | situação do dia a dia e vocabulário do nicho | só o que é público; nada de entrar em grupo fechado |

3. **Ferramentas que aceleram** (conferido em dez/2026; confira na fonte oficial antes de usar): a skill last30days (github.com/mvanhorn/last30days-skill, no catálogo da Central em repos/pesquisa/last30days-skill) pesquisa 30 dias de redes sociais sobre um tema; o MCP do Apify (no catálogo em mcps/pesquisa/apify) exporta comentários em volume, com custo por uso pago pelo dono da conta, então estime o custo e peça "sim" no chat antes de rodar; o Gemini Notebook (notebook.google.com, antigo NotebookLM) sintetiza transcrições longas de vídeos e calls citando o trecho. O GummySearch fechou depois da mudança na API do Reddit; não o indique.
4. **Regras da coleta:** a frase é copiada como foi escrita, com a grafia do autor (corte só o que não interessa, marcando `[...]`). Uma frase por linha. Nunca registre nome, arroba ou foto do autor: a fonte é a plataforma, o link do vídeo, da página ou da reclamação, e a data. Material próprio entra com o nome do arquivo e a data, anonimizado.
5. Registre cada fonte lida no log. Fonte que rende pouco: uma troca de termo; se continuar fraca, marque como esgotada e siga.
6. Pare ao bater {{meta_voc}} com 10% de folga e com pelo menos 3 fontes independentes para cada dor principal. Sem atingir em 3 ciclos (termos novos, concorrentes indiretos, outra plataforma do mesmo público), siga com o número real marcado PARCIAL, sem trocar o público.

**Saída:**

| Fonte | Link ou arquivo | Data da coleta | Itens lidos | Frases aproveitadas | Rendimento (ALTO, MÉDIO, BAIXO, ESGOTADA) |
|---|---|---|---|---|---|

**Checkpoint interno:** alguma frase foi reescrita em vez de copiada? Alguma linha tem nome ou arroba de pessoa? A meta foi batida ou marcada PARCIAL com o número real?

### Etapa 2 · Banco de voz do cliente
**Objetivo:** transformar a coleta num banco que a carta consulta frase por frase.

1. Classifique cada frase numa categoria principal:
   - **Dor:** problema, custo de continuar igual, vergonha, cansaço, medo.
   - **Desejo:** resultado querido, cena do depois, identidade que a pessoa quer ter.
   - **Objeção:** dúvida, desconfiança, motivo para não comprar ("já tentei", "não tenho tempo", "deve ser golpe").
   - **Prova:** o que o público aceita como evidência, o que já viu funcionar e o que exige para acreditar ("só acredito vendo", "funcionou com minha irmã").
2. Dê um subtema a cada frase (ex.: dor · falta de tempo), intensidade de 1 a 3 (1 menção neutra, 2 incômodo claro, 3 emoção forte ou palavra de choque) e frequência (quantas frases do banco repetem a mesma ideia).
3. Marque as frases-ouro: as 8 mais fortes de cada categoria, por intensidade × frequência, com o uso sugerido (headline, lead, bullet, FAQ, P.S.).
4. Monte a tabela de linguagem: a palavra que o especialista usaria e a que o público usa de fato. Na carta, vale a do público.
5. Liste as soluções que o público já tentou e por que diz que falharam. É daqui que sai o mecanismo do problema.

**Saída:**

| ID | Frase literal | Categoria | Subtema | Intensidade 1–3 | Frequência | Fonte (plataforma + link ou arquivo) | Data | Frase-ouro? | Uso sugerido |
|---|---|---|---|---|---|---|---|---|---|

| Categoria | Total de frases | Fontes distintas | Subtema dominante | % do banco |
|---|---|---|---|---|

| Jargão do especialista | Palavra do público | ID da frase |
|---|---|---|

| Solução já tentada | Por que o público diz que falhou | IDs | Frequência |
|---|---|---|---|

**Checkpoint interno:** cada categoria tem pelo menos 20 frases (ou o número da meta)? As frases-ouro têm fonte e data? Alguma frase de "prova" está sendo tratada como depoimento da oferta? Não pode.

### Etapa 3 · Diagnóstico, grande ideia e mecanismo
**Objetivo:** tirar do banco a decisão central da carta.

1. **Consciência e sofisticação** pelo nome do nível (Inconsciente · Consciente do problema · Consciente da solução · Consciente do produto · Totalmente consciente) e pelo estágio de 1 a 5, com a evidência do banco e do que os concorrentes prometem.
2. **Grande ideia:** gere 5 candidatas, cada uma com a frase do banco que a sustenta. Pontue de 0 a 5 em novidade para este público, ligação com a dor dominante, crença que muda, prova disponível e se cabe em uma frase. Escolha a maior soma; empate vai para a de prova disponível mais forte.
3. **Mecanismo do problema:** por que tudo o que o público tentou falhou (tabela de soluções já tentadas), sem culpar a pessoa. **Mecanismo da solução:** como o produto ataca essa causa, a partir do que ele faz de verdade. Teste do nome removido: a lógica se sustenta sem o nome bonito?
4. Se {{promessa_e_mecanismo}} já trouxer promessa e mecanismo travados, não crie outros: valide contra o banco e diga onde eles batem e onde destoam da fala do público. Para aprofundar, os módulos são estrategia/big-idea e estrategia/mecanismo-unico.
5. **Mudança central de crença:** "Hoje acredita que ___. Ao final da carta, acredita que ___."
6. **Escada de crenças:** 5 a 7 degraus, do problema reconhecido até "comprar agora é a decisão óbvia", cada um com o bloco da carta e a prova que precisa.
7. **Objeções:** a dominante e mais 7, cada uma com o ID do banco e o bloco que responde.

**Saída:**

| Candidata a grande ideia | Frase do banco (ID) | Novidade | Dor | Crença | Prova | Uma frase | Total |
|---|---|---|---|---|---|---|---|

| Campo | Decisão | IDs do banco que sustentam | Rótulo (FATO, ALEGAÇÃO, HIPÓTESE, PREMISSA) |
|---|---|---|---|

| Degrau | Crença atual | Crença-alvo | Bloco | Prova necessária | Prova disponível |
|---|---|---|---|---|---|

**Checkpoint interno:** existe um mecanismo só de cada tipo? Cada decisão tem pelo menos 3 IDs do banco? Algum degrau depende de prova que não existe sem marcar?

### Etapa 4 · Briefing de uma página
**Objetivo:** travar tudo de que a carta depende numa folha que qualquer redator ou IA consegue seguir.

Preencha o modelo, com até 450 palavras no total. Cada linha com no máximo duas frases.

```
BRIEFING DA CARTA
Produto e formato:
Para quem (situação):
Nível de consciência e sofisticação:
Grande ideia (uma frase):
Promessa principal:
Mecanismo do problema:
Mecanismo da solução:
Inimigo (método, crença ou indústria, nunca uma pessoa):
3 dores principais, com a frase do público (IDs):
3 desejos principais, com a frase do público (IDs):
Objeção dominante e resposta curta:
Provas disponíveis:
Oferta: entregáveis, bônus, preço e parcelas, garantia:
Urgência real (ou "sem urgência real: usar custo de esperar"):
Tom e assinatura:
Palavras do público a usar:
Palavras vetadas:
Ação pedida (texto do botão):
```

**Checkpoint interno:** o briefing passa de 450 palavras? Algum campo contradiz {{decisoes_travadas}} ou {{preco_bonus_garantia}}?

### Etapa 5 · Headline, subheadline e lead
**Objetivo:** escrever a abertura que faz a pessoa certa continuar lendo.

1. Escreva 10 pares headline + subheadline, cada par vindo de uma frase-ouro (ID) ou da grande ideia. Pelo menos 4 abordagens diferentes entre os 10 (mecanismo, dor nomeada, desejo concreto, objeção invertida, pergunta, revelação).
2. Pontue cada headline de 0 a 5 em especificidade, conflito, concretude e tamanho (até 16 palavras ganha 5). Entregue a melhor e mais 2, com uma linha sobre o porquê.
3. Escreva a pré-headline (até 12 palavras) que qualifica o leitor pela situação.
4. **Lead** de 8% a 12% do tamanho da carta, no tipo que a consciência pede: promessa (produto ou totalmente consciente), problema-solução (consciente do problema), segredo ou mecanismo novo (consciente da solução com sofisticação 3 ou mais), história (inconsciente ou sofisticação 5). A primeira frase usa a fala do público. Um loop aberto principal, que fecha no bloco de mecanismo.
5. Nada de apresentação pessoal antes da promessa ou da lacuna.

**Saída:**

| # | Headline | Subheadline | ID de origem | Especificidade | Conflito | Concretude | Tamanho | Total |
|---|---|---|---|---|---|---|---|---|

E, abaixo da tabela, a pré-headline, o par escolhido e o lead no formato de bloco da Etapa 6.

**Checkpoint interno:** a headline escolhida cumpre algo que a carta prova depois? O loop aberto do lead tem lugar marcado para fechar?

### Etapa 6 · Corpo da carta: problema, história, mecanismo, prova e produto
**Objetivo:** levar o leitor do "é comigo" ao "eu quero isso".

Mapa dos 14 blocos, com a parte de cada um no tamanho total (exemplo em 5.000 palavras):

| # | Bloco | Função | % | Palavras em 5.000 |
|---|---|---|---|---|
| 1 | Pré-headline, headline e subheadline | parar o leitor certo | fora da conta | até 60 |
| 2 | Lead | atenção, relevância e loop aberto | 10% | 500 |
| 3 | Identificação e problema | "é comigo" e o custo de continuar | 8% | 400 |
| 4 | História | tornar a descoberta humana e crível | 15% | 750 |
| 5 | Mecanismo do problema e da solução | "agora entendo por que falhei" e o novo caminho | 14% | 700 |
| 6 | Prova | reduzir o ceticismo | 10% | 500 |
| 7 | Produto e bullets | o que é, como funciona, o que a pessoa ganha | 10% | 500 |
| 8 | Oferta e empilhamento de valor | construir valor peça por peça | 8% | 400 |
| 9 | Preço e ancoragem | tornar o preço pequeno diante do valor | 3% | 150 |
| 10 | Garantia | tirar o risco | 3% | 150 |
| 11 | Para quem é e para quem não é | qualificar e dar permissão | 3% | 150 |
| 12 | FAQ | destravar as objeções restantes | 9% | 450 |
| 13 | Fechamento e CTA final | decidir agora | 4% | 200 |
| 14 | P.S. | segunda porta de entrada para quem rola até o fim | 3% | 150 |

1. Palavras por bloco = tamanho da carta × %. Use o tamanho de {{tamanho}}.
2. **Bloco 3:** a situação nas palavras do público (IDs), por circunstância, nunca por atributo pessoal ("você que está acima do peso" sai; "quando a calça de sempre não fecha" entra). Cena, não adjetivo.
3. **Bloco 4:** história verdadeira de {{assinatura}} ou de um caso autorizado em {{provas}}. Sem história real, use uma cena em segunda pessoa e marque `[HISTÓRIA REAL A INSERIR: o que preciso]`. Nunca personagem fictício apresentado como real.
4. **Bloco 5:** mecanismo do problema em 3 tempos (nomeie a causa, mostre como age, dramatize num exemplo do dia a dia) e mecanismo da solução nos mesmos 3 tempos, com uma analogia simples. Feche aqui o loop do lead.
5. **Bloco 6:** provas em camadas (demonstração, dado próprio, caso autorizado, autoridade relevante), cada uma perto do claim que sustenta. Lacuna: `[PROVA A INSERIR: tipo · formato · onde entra]`.
6. **Bloco 7:** o produto como a forma mais fácil de aplicar o mecanismo, e de 15 a 25 bullets de benefício, cada um saído de uma dor ou desejo do banco (ID no fim da linha, removido na versão final). Bullet com curiosidade e especificidade, sem prometer resultado que a prova não sustenta.
7. **Regras de escrita:** "você", uma ideia por frase, média de até 18 palavras por frase, parágrafos de até 4 linhas, subtítulos que contam a história para quem só passa os olhos. Fora do Brasil, escreva no idioma de {{mercado_idioma}}, com moeda e referências locais; explicações em português.

**Saída (formato exato de cada bloco):**
```
BLOCO 5 · MECANISMO · meta 700 · real 712
[texto corrido, pronto para diagramar]
Elementos de página: [subtítulo, imagem ou diagrama, destaque, botão]
Voz do cliente usada: V012, V047, V088
```

**Checkpoint interno:** o mecanismo aparece antes do produto? Cada bloco cumpre a função da tabela? Alguma prova, número, história ou depoimento foi inventado?

### Etapa 7 · Oferta, garantia, FAQ, CTAs e P.S.
**Objetivo:** transformar desejo em compra sem perder a tensão construída.

1. **Bloco 8:** cada entregável e cada bônus ligado a um obstáculo do banco que ele remove. Valor só com a ancoragem permitida em {{preco_bonus_garantia}}; sem ancoragem, compare com o custo das alternativas e do problema, sem inventar valor em reais.
2. **Bloco 9:** preço e parcelas exatamente como nos insumos. Nunca arredonde nem crie desconto.
3. **Bloco 10:** garantia exatamente como nos insumos, escrita como inversão de risco, com o passo a passo para pedir.
4. **Bloco 11:** para quem é e para quem não é, por situação, com 4 a 6 linhas de cada lado.
5. **Bloco 12:** 8 a 12 perguntas, todas vindas de objeções do banco (ID), na ordem de frequência. Resposta curta, com a prova ou o fato da oferta que a sustenta.
6. **CTAs:** o texto do botão fala do que a pessoa ganha ou faz ("Quero começar hoje"), com uma linha de apoio abaixo (acesso, pagamento, garantia). Pelo menos 4 posições: depois do bloco 8, depois do 10, depois do 12 e no 13. Urgência só com motivo real dos insumos; sem ele, use o custo de esperar. Nada de contador falso nem vagas inventadas.
7. **Bloco 13:** fechamento circular que volta à imagem do lead, a escolha entre continuar igual e o novo caminho, e o CTA final.
8. **Bloco 14:** 2 ou 3 P.S., cada um com uma função: reforçar a garantia, resumir a oferta para quem rolou direto, e lembrar o motivo real de agir agora (ou o custo de esperar). O último P.S. leva o CTA.

**Saída:** os blocos 8 a 14 no formato da Etapa 6 e o mapa de CTAs:

| Posição | Bloco | Texto do botão | Linha de apoio |
|---|---|---|---|

**Checkpoint interno:** preço, parcelas, bônus e garantia batem palavra por palavra com os insumos? Toda pergunta do FAQ tem ID de objeção? Alguma urgência sem motivo real?

### Etapa 8 · Versão curta para página mobile
**Objetivo:** a mesma carta, enxuta para quem chega pelo celular e decide rolando.

1. De 800 a 1.200 palavras, reaproveitando as melhores frases da carta longa. Frase nova só nas transições.
2. Ordem: headline curta (até 12 palavras) e subheadline → identificação em 3 frases → mecanismo em um parágrafo e 3 bullets → uma prova forte → oferta em lista → preço e garantia → CTA → FAQ com as 5 objeções mais frequentes → P.S. com CTA.
3. Parágrafo de até 40 palavras (cerca de 6 a 7 linhas numa tela de 375 px de largura). Subtítulo a cada 2 ou 3 parágrafos. Botão depois da oferta e repetido a cada 2 ou 3 telas até o fim.
4. Marque as dobras: `TELA 1`, `TELA 2`... (uma tela ≈ 90 a 120 palavras com imagem).

**Saída:** a versão mobile em texto corrido com as marcações de tela e a linha `MOBILE · N palavras · N telas · N botões`.

**Checkpoint interno:** está entre 800 e 1.200 palavras? Algum parágrafo passa de 40 palavras? O mecanismo sobreviveu ao corte?

### Etapa 9 · Revisão: contagem, provas, linguagem do cliente e marcas de escrita de IA
**Objetivo:** garantir que a carta cabe no tamanho, não inventa prova e soa como gente.

1. **Contagem:** palavras reais de cada bloco. Desvio acima de 10% da meta: reescreva o bloco até entrar na faixa, sem mexer na meta.
2. **Provas:** toda promessa e afirmação de resultado tem a prova de {{provas}} por perto ou o marcador `[PROVA A INSERIR: tipo · formato · onde entra]`, que vai para a lista de provas a produzir. Nada inventado.
3. **Cobertura da voz do cliente:** liste as expressões do banco que entraram na carta (pelo menos 15), com ID e bloco. Abaixo de 15, troque jargão por fala do público até chegar lá.
4. **Varredura de marcas de escrita de IA.** O critério é a lista abaixo (adaptada do guia público "Signs of AI writing" da Wikipédia, a mesma base da skill humanizer, no catálogo em skills/copy/humanizer). Não use nota de detector de IA: esses detectores erram com frequência em texto de vendas e não dizem o que corrigir.

| Sinal | Como aparece em português | Correção |
|---|---|---|
| Importância inflada | "um verdadeiro divisor de águas", "marca uma nova era" | diga o que muda, com um fato |
| Linguagem promocional vazia | "incrível", "poderoso", "revolucionário", "jornada transformadora" | troque por um detalhe concreto ou corte |
| Análise de gerúndio | "...reforçando a importância de", "...contribuindo para" | frase nova com sujeito e verbo |
| Atribuição vaga | "especialistas dizem", "estudos mostram" | fonte real ou corte |
| Vocabulário típico de IA | "além disso", "crucial", "fundamental", "mergulhar", "cenário", "desbloquear", "potencializar", "no mundo de hoje" | a palavra que o público usa (tabela da Etapa 2) |
| Evitar o verbo ser | "serve como", "se apresenta como", "atua como" | "é" |
| Paralelismo negativo | "não é apenas X, é Y", "não se trata de X, mas de Y" | afirme Y direto, no máximo uma vez na carta |
| Regra de três em série | listas de três adjetivos ou três itens em todo parágrafo | use o número real de itens |
| Troca de sinônimos | o mesmo objeto com quatro nomes | um nome só, o do público |
| Falso intervalo | "de iniciantes a especialistas", "do básico ao avançado" sem escala real | diga para quem é |
| Travessão em excesso | travessão no lugar de vírgula, ponto ou dois-pontos | pontuação comum |
| Negrito e listas com título em linha | negrito em toda frase, "**Benefício:** texto" | negrito só no que decide |
| Artefato de conversa | "Claro!", "Espero que ajude", "Ótima pergunta" | corte |
| Ressalva excessiva | "pode ser que, em alguns casos, talvez" | afirme o que a prova sustenta e corte o resto |
| Frase de enchimento | "vale ressaltar que", "é importante notar que" | corte e comece pela informação |
| Conclusão genérica positiva | "o futuro é promissor", "o céu é o limite" | feche com a ação pedida |
| Ritmo uniforme | todas as frases com o mesmo tamanho e a mesma estrutura | alterne frases curtas e longas |
| Abertura de manual | "Imagine...", "Você já se perguntou...?" em todo bloco | no máximo uma vez, e só se vier da fala do público |

5. **Leitura em voz alta:** leia cada bloco como se falasse com uma pessoa do público. Marque onde o fôlego acaba antes do ponto, onde a língua trava, palavra que ninguém do público diria e frase que só faz sentido escrita. Reescreva cada marca.
6. **Revisão de copy:** a abertura isola o leitor; a promessa é específica; a prova está perto do claim; o texto fala com "você"; cada bloco puxa o próximo; a ação pedida é uma só.

**Saída:**

| Bloco | Meta | Real | Desvio | Ajuste feito |
|---|---|---|---|---|

| Expressão do público | ID | Bloco onde entrou |
|---|---|---|

| Sinal de IA | Ocorrências na 1ª versão | Ocorrências na final | Exemplo corrigido (antes → depois) |
|---|---|---|---|

| Bloco | Marcas da leitura em voz alta | Corrigido |
|---|---|---|

**Checkpoint interno:** todos os blocos dentro de 10%? Zero ocorrência dos sinais na versão final? Leitura em voz alta registrada em todos os blocos?

## 6. Entregável final
Nesta ordem, sem preâmbulo:
1. **Resumo** de até 5 linhas: modo, tamanho real da carta e da versão mobile, grande ideia em uma frase, headline escolhida, status do contrato.
2. **Contrato** com o status de cada critério.
3. **Banco de voz do cliente:** log de coleta, banco completo com fonte e data por frase, resumo por categoria, tabela de linguagem e soluções já tentadas (Etapas 1 e 2).
4. **Grande ideia, mecanismos, escada de crenças e objeções** (Etapa 3).
5. **Briefing de uma página** (Etapa 4).
6. **Headlines:** tabela das 10, a melhor e mais 2, e a pré-headline (Etapa 5).
7. **Carta completa**, blocos 1 a 14, com os IDs de voz do cliente removidos do texto e mantidos só na linha "Voz do cliente usada" (Etapas 5 a 7), e o mapa de CTAs.
8. **Versão mobile** (Etapa 8).
9. **Revisão:** contagem, provas, cobertura da voz do cliente, varredura de marcas de IA e leitura em voz alta (Etapa 9).
10. **Provas a produzir:** lista única de tudo marcado `[PROVA A INSERIR]` e `[HISTÓRIA REAL A INSERIR]`, com formato e bloco.
11. **Links** das fontes de voz do cliente, em texto puro, um por linha.
12. **Handoff:**
```
HANDOFF DO PROJETO
Projeto:
Etapa concluída: Carta de vendas do zero
Agente: copy
Versão e data:
Objetivo:
Entradas utilizadas:
Evidências confirmadas: banco de voz do cliente com N frases de N fontes
Hipóteses abertas: grande ideia e headline ainda não testadas em tráfego
Decisões aprovadas: grande ideia, mecanismos, headline escolhida, preço, garantia
Artefatos produzidos: banco de voz do cliente, briefing, carta longa, versão mobile (com o local de gravação)
Claims e provas pendentes:
Riscos e restrições:
Métrica principal: conversão da página (compras ÷ visitas únicas) e cliques no primeiro botão ÷ visitas
Portão de aprovação: pendente, aprovação da carta e das provas
Próximo agente: funil (diagramação da página, botões e checkout) e criativos (hooks a partir das frases-ouro)
Próxima ação única:
```

## 7. Autoverificação final
Antes de entregar, marque cada item como CONCLUÍDO, PARCIAL (com o porquê e o número real) ou BLOQUEADO (com o que destrava). Corrija o que falhar.
- [ ] Todos os insumos da Etapa 0 foram lidos e usados.
- [ ] Banco de voz do cliente na meta, com fonte e data em 100% das frases e nenhum nome ou arroba de pessoa.
- [ ] Nenhuma frase do banco foi reescrita; cortes marcados com `[...]`.
- [ ] Uma grande ideia, um mecanismo do problema e um da solução, cada um com pelo menos 3 IDs do banco.
- [ ] Briefing com até 450 palavras, coerente com as decisões travadas.
- [ ] 10 headlines pontuadas em 4 critérios, com a melhor e mais 2.
- [ ] 14 blocos, palavras reais dentro de 10% da meta em cada um e no total.
- [ ] Preço, parcelas, bônus e garantia idênticos aos insumos; urgência só com motivo real.
- [ ] FAQ de 8 a 12 perguntas, todas com ID de objeção.
- [ ] Pelo menos 4 botões ao longo da carta e CTA no último P.S.
- [ ] Pelo menos 15 expressões do público na carta, com ID e bloco.
- [ ] Versão mobile entre 800 e 1.200 palavras, parágrafos de até 40 palavras.
- [ ] Zero ocorrência dos sinais de escrita de IA na versão final e leitura em voz alta feita em todos os blocos.
- [ ] Nenhuma prova, número, depoimento ou história inventada; todas as lacunas marcadas e listadas.
- [ ] Decisões travadas respeitadas.

**Varredura de resíduos** (na carta e na versão mobile; as tabelas de controle ficam como estão): remova `<td`, `</tr>`, "status", "versão", "placeholder", "lorem", "a confirmar", "em definição", "exemplo de frase", IDs de voz do cliente dentro do texto, notas internas. Em Google Docs e Notion, remova também `#`, `*` e travessão usado como separador. Os únicos marcadores permitidos na carta são `[PROVA A INSERIR]` e `[HISTÓRIA REAL A INSERIR]`.

## 8. Limites e riscos
- **Voz do cliente não é depoimento.** Frase de comentário, review ou reclamação de terceiro serve de linguagem e de pesquisa; não pode aparecer na carta atribuída a cliente da oferta, nem com nome, foto ou arroba de quem escreveu.
- **Dados pessoais:** o banco guarda a frase, a fonte e a data, nunca a identidade do autor. Material próprio (calls, suporte, pesquisas) entra anonimizado.
- **Limites reais:** não inventar depoimento, caso, número, estudo, autoridade ou escassez; não usar nome, imagem ou voz de pessoa real sem consentimento por escrito, nem marca de veículo de imprensa sem autorização; não copiar frase, história ou nome de mecanismo de carta concorrente; avatar ou voz sintética nunca aparece como cliente real.
- **Prova a inserir:** promessa sem prova disponível fica na carta com `[PROVA A INSERIR]` e entra na lista de provas a produzir; nunca é sustentada por prova inventada.
- O que não puder ser feito vai para "Não executado e por quê", em até 5 linhas.
