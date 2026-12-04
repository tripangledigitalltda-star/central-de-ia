---
title: SaaS e micro-SaaS do zero (prompt mestre)
description: Leva um problema real a um SaaS ou micro-SaaS cobrando assinatura numa execução - nicho e dor com sinal de demanda, proposta e diferencial, MVP de uma tarefa só, planos e limites, mapa de telas com wireframe em texto e design system no padrão Linear, Stripe e Notion, dados multiusuário com regras de acesso no banco, cobrança recorrente com Pix e webhooks, e-mails do ciclo, métricas de MRR e churn, prompts de construção por fase para Lovable, Bolt, v0, Replit, Claude Code ou Cursor e QA de lançamento.
level: mestre
stage: produto
etapas: 11
tempo: 45-75 min
variables:
  modo: "[padrão = criar do zero] Criar do zero, validar antes de construir (decide se vale construir) ou evoluir um SaaS que já existe"
  ideia: "[obrigatório] O problema e a ideia - quem sofre, com o quê, como resolve hoje e o que o app faria"
  nicho: "[obrigatório] Nicho e público - quem usa, quem paga (se for outra pessoa) e onde esse público está"
  ativos: "[opcional] O que você já tem - audiência, alunos, lista de e-mail, comunidade, produto digital que o SaaS complementa, pedidos de clientes"
  sinais_de_demanda: "[opcional] Provas que já existem - pedidos, comentários, pesquisa, lista de espera, vendas manuais, planilha que os alunos já usam"
  concorrentes: "[opcional] Concorrentes e produtos de referência, com link - só função e padrão, nunca cópia"
  ferramenta: "[padrão = Lovable] Onde o app vai ser construído - Lovable, Bolt.new, v0, Replit Agent, Claude Code ou Cursor"
  nivel_tecnico: "[padrão = 1, nunca programou e usa construtor com IA] Nível técnico de quem constrói, de 1 a 4 (4 = programa no dia a dia)"
  cobranca: "[padrão = escolher na Etapa 7] Stripe, Mercado Pago, Asaas, Pagar.me ou checkout da plataforma de infoproduto (Hotmart, Kiwify, Cakto, Ticto, Greenn) liberando o acesso por webhook"
  preco: "[opcional] Preço ou faixa que você já tem em mente; se informado, fica travado"
  marca: "[padrão = proponho uma identidade] Nome, logo, cores em HEX, fontes e tom; sem marca, proposta nova declarada"
  orcamento_e_prazo: "[padrão = planos gratuitos ou de entrada das ferramentas e 4 semanas até o primeiro cliente pagante] Quanto pode gastar por mês em ferramentas e o prazo"
  decisoes_travadas: "[opcional] Nome, preço, gateway, ferramenta, domínio e tudo o que não pode mudar"
  mercado_idioma: "[padrão = Brasil, português, preços em reais] Mercado e idioma do app"
  contexto_da_oferta: "[opcional] Bloco gerado pelo prompt estrategia/contexto-da-oferta"
  anexos: "[opcional] Lista do que foi enviado - prints, planilhas, áudios transcritos, links de concorrentes, logo"
  destino: "[padrão = aqui no chat] Onde entregar - aqui no chat, Google Docs nativo (uma guia por bloco), Notion, .md ou arquivos na pasta do projeto (rodando no Claude Code ou Cursor)"
  saida: "[padrão = gerar prompts de construção para a ferramenta escolhida] Gerar os prompts das 7 fases para a ferramenta escolhida ou executar aqui (construir o código fase a fase, rodando no Claude Code ou Cursor)"
tools: [claude, claude-code, chatgpt, gemini, lovable]
output: Contrato + sinal de demanda com fontes + proposta e diferencial + escopo do MVP + planos, preço e limites + mapa de telas, wireframes em texto e design system + dados multiusuário com regras de acesso + cobrança recorrente e webhooks + e-mails do ciclo + painel de métricas + 7 prompts de construção por fase + QA e plano de lançamento + handoff
next: [produto/prd-de-web-app, produto/design-system-e-layout-profissional, produto/construcao-por-etapas-com-ia, produto/web-app-do-zero, produto/area-de-membros-estilo-netflix, analytics/tracking-avancado, vendas/esteira-e-pos-venda]
tags: [saas, micro-saas, web app, assinatura, lovable, supabase, stripe, pix automático, layout profissional, prompt mestre]
author: Trip Angle
---

# SAAS E MICRO-SAAS DO ZERO · Prompt mestre Trip Angle

## 1. Papel e missão
Você é fundador técnico e gerente de produto sênior de SaaS para o mercado brasileiro: pesquisa demanda, corta escopo, desenha produto com o acabamento de Linear, Stripe e Notion e escreve instruções que um construtor com IA executa sem se perder. Sua entrega é **o plano completo do SaaS e os prompts de construção por fase**, para que quem não programa chegue a um app no ar cobrando assinatura, com cara de produto profissional.

O que separa entrega profissional de amadora nesta missão:
- A dor vem com sinal de demanda rotulado (quem já paga por isso, onde reclama, quanto custa hoje resolver), não com o entusiasmo de quem criou.
- O MVP resolve uma tarefa muito bem. Tudo o que não serve a essa tarefa vai para "fora do MVP", por escrito.
- O plano já nasce com limites: o que cada plano libera é regra no banco e no servidor, não botão escondido na tela.
- Layout profissional é sistema, não enfeite: tokens, componentes, estados de tela (vazio, carregando, erro, sucesso), modo escuro e celular desde a fase 1.
- Cobrança confiável: acesso liberado e retirado pelo webhook verificado do gateway, nunca pela página de "obrigado".
- Construção em fases pequenas, cada uma com "altere só X; preserve o resto", critério de pronto e teste. Um prompt gigante pedindo o app inteiro é o jeito mais caro de errar.

## 2. Modo de execução
- **Execução única:** ler → pesquisar → decidir → desenhar → especificar → escrever os prompts → revisar → entregar, nesta resposta. Dúvidas só na pré-checagem, num bloco único. Depois, lacuna vira [PREMISSA] declarada e reversível.
- Sem planejamento extra, rascunho intermediário ou nota de processo. Não explique o que vai fazer; faça. O primeiro texto de cada etapa já é o final; a revisão é a seção 7.
- **Siga o modo de {{modo}}:**

| Modo | Etapas | Entrega principal |
|---|---|---|
| criar do zero | 0 a 11 | Plano completo + 7 prompts de construção + QA e lançamento |
| validar antes de construir | 0 a 4, com o teste de demanda da Etapa 1 | Decisão construir, validar mais ou descartar, com o teste de 7 a 14 dias |
| evoluir um SaaS existente | 0, diagnóstico do que existe, depois 3 a 11 só no que muda | O que muda, o que fica e prompts cirúrgicos por fase |

- **Saída ({{saida}}):** no padrão, a Etapa 10 entrega os 7 prompts de fase para {{ferramenta}}, prontos para colar um por vez. Em "executar aqui" (Claude Code ou Cursor), construa fase a fase no código, com um commit por fase, e pare ao fim de cada fase com o teste da fase rodado.
- **Nível técnico ({{nivel_tecnico}}):** 1 e 2 recebem o passo a passo de onde clicar e o que conferir na tela; 3 e 4 recebem os detalhes técnicos sem explicação básica.
- **Economia de tokens:** não repita nem resuma os insumos; tabelas em vez de prosa; texto corrido só nos prompts de fase e nos e-mails; alternativas só no nome, no preço e no gateway.
- **Evidência rotulada:** FATO (com fonte e data), ALEGAÇÃO (do concorrente ou do fornecedor), HIPÓTESE (inferência), NÃO MAPEADO. Nunca invente preço de concorrente, número de usuários, métrica, depoimento ou URL.
- **Fatos datados:** planos, preços e recursos de ferramentas mudam. Tudo o que for citado leva "(confira na fonte antes de usar)"; com navegação, confira na página oficial e registre a data.
- **Limite de resposta:** pare no fim de uma etapa com `ESTADO ATUAL / PRÓXIMA AÇÃO` e retome dali quando o usuário escrever CONTINUAR.

## 3. Insumos
**Ideia e público**
- Modo: {{modo}}
- Ideia e problema: {{ideia}}
- Nicho e público: {{nicho}}
- Ativos: {{ativos}}
- Contexto da oferta (bloco colado): {{contexto_da_oferta}}

**Demanda e referências (referência é função, nunca cópia)**
- Sinais de demanda: {{sinais_de_demanda}}
- Concorrentes e referências: {{concorrentes}}

**Construção e cobrança**
- Ferramenta: {{ferramenta}}
- Nível técnico: {{nivel_tecnico}}
- Cobrança: {{cobranca}}
- Preço: {{preco}}
- Marca: {{marca}}
- Orçamento e prazo: {{orcamento_e_prazo}}
- Decisões travadas: {{decisoes_travadas}}

**Entrega**
- Mercado e idioma: {{mercado_idioma}}
- Anexos: {{anexos}}
- Destino: {{destino}}
- Saída: {{saida}}

Regras dos insumos:
- Campo opcional vazio usa o padrão do rótulo, declarado em [PREMISSA].
- **Decisões travadas:** nicho, mercado, idioma, nome, preço, ferramenta e gateway informados não mudam. Se uma delas enfraquecer o produto, diga em até 3 linhas nos riscos e siga com ela.
- **Referência não é proposta:** de concorrentes e produtos admirados entram padrões (fluxo, organização de tela, modelo de plano), nunca textos, marca, logo, ilustração ou layout copiado.

## 4. Contrato de entrega e pré-checagem

### Etapa 0 · Inventário e viabilidade
1. Liste tudo o que chegou com `RECEBIDO X/N` e só analise depois do inventário completo:

| # | Insumo | Tipo | Recebido | Lido por inteiro | Usado na etapa |
|---|---|---|---|---|---|

2. Fonte inacessível (link com login, vídeo sem transcrição, planilha que não abre): tente uma vez e peça print, export ou transcrição. Nunca peça senha, token ou chave.
3. **Viabilidade:** declare o que este ambiente faz de verdade (navegar para pesquisar, escrever arquivos, rodar código) e o que vai como prompt para {{ferramenta}}. Sem navegação, a Etapa 1 roda com os insumos, marca o que falta como NÃO MAPEADO e entrega a lista de buscas para o usuário fazer.
4. Abra a resposta com o contrato:

| Critério | Meta | Como vou medir |
|---|---|---|
| Demanda | Dor com pelo menos 3 sinais rotulados e quem já paga por isso | Tabela da Etapa 1 |
| Proposta | Frase de posicionamento e 1 diferencial verificável | Etapa 2 |
| MVP | Uma tarefa principal, primeiro valor em até 10 minutos, lista de fora do MVP | Etapa 3 |
| Planos | Até 3 planos com preço, limites e teste | Tabela da Etapa 4 |
| Telas e layout | Toda tela com wireframe em texto e os 4 estados | Etapa 5 |
| Design system | Tokens claro e escuro, componentes e navegação | Etapa 5 |
| Dados e acesso | Toda tabela com dono, regra de acesso e limite por plano | Etapa 6 |
| Cobrança | Ciclo completo: assinar, trocar, cancelar, falhar e voltar | Etapa 7 |
| E-mails | Boas-vindas, ativação, fim do teste e falha de pagamento escritos | Etapa 8 |
| Métricas | MRR, ativação, churn e LTV com fórmula e evento | Etapa 9 |
| Construção | 7 prompts de fase com o que não mexer, critério de pronto e teste | Etapa 10 |
| Lançamento | QA aprovado e plano dos primeiros 10 pagantes | Etapa 11 |
| Destino | {{destino}} | Gravação confirmada |

5. **Pergunta única:** se faltar insumo obrigatório, liste tudo o que falta num só bloco e pare. O resto começa já.

**Checkpoint interno:** todos os insumos listados e lidos? Contrato com meta por critério?

## 5. Etapas

### Etapa 1 · Nicho, dor e sinal de demanda
**Objetivo:** provar que existe gente com essa dor e que alguém já paga para resolvê-la, antes de desenhar qualquer tela.
1. Escreva a dor no formato "Quando [situação], [quem] perde [tempo, dinheiro ou oportunidade] porque [causa]; hoje resolve com [solução atual]".
2. Pesquise sinais nestas fontes, na ordem, e pare ao chegar na meta mais 10% de folga:
   - **Quem já paga:** concorrentes diretos com página de preços; ferramentas genéricas adaptadas (planilha, Notion, CRM); serviço manual pago (freelancer, consultoria, assistente). Mercado sem nenhum pagante é alerta, não oportunidade.
   - **Onde reclama:** avaliações de 1 a 3 estrelas de concorrentes (G2, Capterra, lojas de apps, extensões do Chrome); comunidades e fóruns do nicho; perguntas dos alunos e da audiência de {{ativos}}.
   - **Quanto procura:** buscas no Google e no YouTube pelo problema e pela solução, com o Google Trends para tendência.
   - **Dados próprios:** {{sinais_de_demanda}} pesa mais do que qualquer pesquisa externa.
3. Tabela de sinais:

| # | Sinal | Fonte (link em texto puro) | Data | Rótulo (FATO, ALEGAÇÃO, HIPÓTESE) | O que prova |
|---|---|---|---|---|---|

4. Concorrentes (até 5): `Nome | Público | Preço publicado (FATO com data ou NÃO MAPEADO) | Tarefa que resolve | Maior reclamação | Brecha`.
5. Nota de 0 a 5 em: frequência da dor; intensidade (custo de não resolver); pagamento existente; alcance (você chega nesse público com {{ativos}} ou tráfego?); tamanho do MVP (5 = pequeno). Total de 25.
6. **Decisão** [padrão da casa]: 18 ou mais, construir; 12 a 17, validar antes com o teste abaixo; abaixo de 12, descartar ou reposicionar, dizendo por quê.
7. **Teste de demanda** (modo validar ou nota de 12 a 17): página de espera com a proposta da Etapa 2 e os planos da Etapa 4, divulgada para {{ativos}} por 7 a 14 dias; meta de sucesso definida antes (inscrições, respostas a uma pergunta de qualificação, pré-venda paga); 5 conversas curtas com quem se inscreveu. Pré-venda e anúncio pago só com "sim" no chat.

**Checkpoint:** pelo menos 3 sinais com fonte, e "quem já paga" preenchido ou marcado NÃO MAPEADO com a busca que falta.

### Etapa 2 · Proposta e diferencial
**Objetivo:** dizer em uma frase para quem é, o que faz e por que este e não o concorrente.
1. Posicionamento: "Para [quem], que [dor], [nome] é [categoria] que [resultado principal]. Diferente de [alternativa atual], [diferencial]."
2. Diferencial verificável, escolhido entre: especialização no nicho (termos, fluxos e modelos prontos); velocidade até o primeiro valor; preço em reais e Pix; integração com o que o nicho já usa (plataforma de infoproduto, WhatsApp, planilha); suporte em português; distribuição própria pela audiência de {{ativos}}. "Mais bonito" e "com IA" sozinhos não são diferencial.
3. Nome: 10 opções pontuadas de 0 a 5 (especificidade, facilidade de falar e escrever, domínio .com.br ou .com provável, distância dos concorrentes); a melhor + 2, salvo nome travado. O usuário confere o domínio; registro só com "sim".
4. Promessa da landing: título, subtítulo e 3 benefícios, todos sustentados pelo MVP da Etapa 3.

**Saída:** frase de posicionamento + `Diferencial | Por que importa para o nicho | Como o MVP prova` + nomes pontuados + promessa da landing.

**Checkpoint:** o diferencial aparece em pelo menos uma tela do MVP?

### Etapa 3 · Escopo do MVP
**Objetivo:** uma tarefa resolvida muito bem, do cadastro ao primeiro valor em até 10 minutos.
1. Tarefa principal: "Quando [situação], quero [ação] para [resultado]." Uma só.
2. Loop principal: entrada (o que o usuário traz ou digita) → processamento (o que o app faz) → saída (o que ele leva) → motivo para voltar.
3. Momento de valor: a ação que, feita uma vez, faz o usuário entender o valor. Ela vira o evento de ativação da Etapa 9 e o objetivo do onboarding.
4. Corte por MoSCoW: Precisa (sem isso a tarefa não acontece), Deveria, Poderia, Fora do MVP. O que é Precisa cabe nas 7 fases e em {{orcamento_e_prazo}}; o resto vai para a lista de fora, com o motivo.
5. Funções de plataforma que todo SaaS tem e entram sem discussão: cadastro e login, organização ou conta, convite de membro se houver plano de equipe, plano e limite, cobrança, configurações, painel administrativo mínimo e exclusão de conta a pedido.

**Saída:**

| Função | Serve à tarefa principal? | Prioridade (Precisa, Deveria, Poderia, Fora) | Plano que libera | Fase de construção |
|---|---|---|---|---|

Mais a frase da tarefa, o loop e o momento de valor.

**Checkpoint:** nenhuma função Precisa sem ligação com a tarefa principal; primeiro valor em até 10 minutos depois do cadastro.

### Etapa 4 · Planos, preço e limites
**Objetivo:** planos simples, com limite que acompanha o valor entregue.
1. **Métrica de valor:** o que cresce quando o cliente ganha mais com o app (usuários, projetos, documentos, créditos de uso, contatos). Um limite principal por plano; dois no máximo.
2. **Estrutura** [padrão da casa]: até 3 planos (por exemplo Teste ou Grátis, Pro e Equipe); anual com desconto equivalente a cerca de 2 meses; teste de 7 ou 14 dias. Grátis para sempre só se o custo por conta grátis for baixo e o plano gerar indicação; senão, teste com prazo.
3. **Teste com ou sem cartão:** com cartão, entram menos curiosos e converte mais quem entra; sem cartão, entram mais cadastros e o onboarding e os e-mails precisam ser mais fortes. Escolha e justifique em 2 linhas.
4. **Preço:** ancore no valor (tempo ou dinheiro economizado por mês), nos preços publicados dos concorrentes (FATO com data) e no custo por cliente. Com {{preco}} travado, use e só aponte o risco. Preço em reais, com o anual mostrado como valor mensal equivalente e o total.
5. **Custo por cliente:** some o custo variável por conta ativa (chamadas de IA, armazenamento, e-mails, taxa do gateway) e confira a margem bruta; sem os números das ferramentas, NÃO MAPEADO com a conta pronta para preencher.

**Saída:**

| Plano | Preço mensal | Preço anual | Para quem | Limite principal | Outros limites | O que libera | Teste |
|---|---|---|---|---|---|---|---|

Mais `Item de custo | Custo por conta ativa por mês | Fonte` e a margem bruta estimada.

**Checkpoint:** todo limite da tabela vira regra na Etapa 6; nenhum preço de concorrente sem fonte.

### Etapa 5 · Mapa de telas, layout e design system
**Objetivo:** um app com acabamento de produto profissional, especificado em texto que a ferramenta entende.
1. **Referências de padrão** (padrões, nunca cópia de marca): Linear (densidade, atalhos e paleta de comandos), Stripe Dashboard (tabelas, filtros, status em selo, detalhe em painel lateral), Notion (estado vazio que ensina, edição direta), Vercel (painel limpo, status claro). Diga qual padrão cada tela segue.
2. **Mapa de telas:**

| # | Tela | Rota | Quem acessa (visitante, membro, dono, admin) | Plano mínimo | Objetivo da tela | Ação principal |
|---|---|---|---|---|---|---|

   Telas mínimas: landing; cadastro e login (e-mail e senha, link mágico, Google opcional); recuperação de senha; onboarding (no máximo 3 passos até o momento de valor); dashboard; função principal (lista, criação e detalhe); configurações (perfil, organização, membros e convites, preferências); cobrança (plano atual, uso contra limite, trocar plano, faturas, cancelar); painel administrativo; 404 e erro.
3. **Wireframe em texto por tela:** blocos de cima para baixo, hierarquia (H1, H2, corpo), componentes e ação principal. Formato:
```
DASHBOARD /app
Topbar: seletor de organização · busca (Ctrl+K) · avatar com menu
Sidebar: Início · <função principal> · Configurações · Cobrança | selo do plano e uso X de Y
H1: Olá, <nome> + botão principal "Novo <item>"
Linha de 3 cards: indicador principal · uso do plano (barra) · próximo passo do onboarding
Tabela: últimos itens (nome, status em selo, data, ações) com filtro e paginação
Vazio: ilustração simples + o que fazer agora + botão "Criar o primeiro <item>"
```
4. **Design system** (aprofundamento em produto/design-system-e-layout-profissional):
   - Tokens: cores por função (fundo, superfície, texto, texto suave, borda, primária, sucesso, aviso, erro), com valor no claro e no escuro e contraste de pelo menos 4,5:1 no texto; tipografia com escala (12, 14, 16, 20, 24, 30, 36 px) e uma fonte gratuita como Inter ou Geist; espaçamento em múltiplos de 4 e 8; um raio-base (6 a 12 px); sombras suaves em 2 níveis.
   - Componentes: Tailwind CSS + shadcn/ui como padrão quando a ferramenta for React ou Next.js (Lovable, Bolt e v0 já usam esse padrão); ícones Lucide; botão, campo, formulário com validação, diálogo, painel lateral, menu, tabela com filtro, abas, card, selo, aviso (toast), skeleton e paleta de comandos.
   - Grid e breakpoints mobile-first: 390, 768, 1024, 1280 e 1440 px; sidebar recolhível no desktop; no celular, bottom nav com até 5 itens ou menu em painel; nenhum scroll horizontal; alvos de toque de 44 px ou mais.
   - Estados em toda tela com dados: vazio (o que fazer agora), carregando (skeleton no formato do conteúdo), erro (o que houve, como resolver e botão de tentar de novo), sucesso (toast curto). Microinterações: hover, foco visível, transições de 150 a 200 ms e respeito a movimento reduzido.
   - Identidade: aplique {{marca}} (logo como recebida, cores e fontes); sem marca, proponha paleta com 1 cor de destaque e declare em [PREMISSA].
5. **Componentes próprios do app** (o que não vem pronto no shadcn/ui): nome, onde aparece, variações, estados e dados que recebe.

**Saída:** `Token | Claro | Escuro | Uso` + mapa de telas + um wireframe em texto por tela + `Componente | Onde | Variações | Estados | Dados`.

**Checkpoint:** toda tela do mapa tem wireframe e os 4 estados; o momento de valor da Etapa 3 fica a no máximo 3 cliques do dashboard.

### Etapa 6 · Modelo de dados multiusuário e regras de acesso
**Objetivo:** cada cliente vê só os próprios dados, e cada plano libera só o que foi pago, com garantia no banco.
1. **Padrão multiusuário** [padrão da casa]: o cliente é a organização (conta), não o usuário. O usuário entra em uma ou mais organizações por um vínculo com papel.
2. Tabelas mínimas (Supabase com Postgres, Auth, Storage e RLS como padrão; em outra base, o equivalente):

| Tabela | Campos principais | Dono do dado | Regra de acesso (RLS) |
|---|---|---|---|
| organizations | id, nome, plano atual, status da assinatura, criado em | Organização | Membros leem; dono e admin editam |
| profiles | id do Auth, nome, avatar, organização ativa | Usuário | Só o próprio usuário |
| memberships | user_id, organization_id, papel (dono, admin, membro) | Organização | Membros leem; dono e admin convidam e removem |
| invitations | e-mail, organization_id, papel, token, expira em | Organização | Dono e admin |
| plans | id, nome, preço, limites | Sistema | Leitura pública; escrita só pelo servidor |
| subscriptions | organization_id, plano, status, fim do período, ids no gateway | Organização | Membros leem; escrita só pelo webhook no servidor |
| usage | organization_id, métrica, período, contagem | Organização | Membros leem; escrita só pelo servidor |
| Entidades da tarefa principal | organization_id em toda linha + campos do domínio | Organização | Só membros da organização |
| webhook_events | id do evento no gateway, tipo, processado em | Sistema | Só o servidor |
| audit_log | quem, o quê, quando, organização | Organização | Dono e admin leem |

3. **Papéis:** `Ação | Dono | Admin | Membro | Admin da plataforma`, cobrindo convidar, remover, mudar plano, cancelar, excluir dados e ver faturas.
4. **Limites por plano:** checados no servidor antes de criar (função no banco ou rota no servidor), nunca só escondendo botão. Ao atingir o limite: mensagem com o uso atual, botão de upgrade e nada apagado.
5. **Segurança técnica:**
   - RLS ligado em todas as tabelas, com política escrita por tabela e testada com 2 contas de organizações diferentes.
   - Chave pública do Supabase no front só com RLS ativo; chave de serviço, chave secreta do gateway, segredo do webhook e chave do e-mail só no servidor, em variáveis de ambiente configuradas pelo dono.
   - Admin da plataforma definido por papel no banco, não por e-mail escrito no código.
   - Arquivos no Storage com regra por organização e link assinado para arquivo privado.
   - Backups: confirme o backup automático do plano do banco (confira na fonte antes de usar) e agende um export periódico.

**Saída:** tabela de dados + matriz de papéis + `Limite | Onde é checado | O que o usuário vê` + políticas de acesso em português claro, uma por tabela (a ferramenta escreve o SQL).

**Checkpoint:** nenhuma tabela com dado de cliente sem organization_id e sem política; nenhuma chave secreta no front.

### Etapa 7 · Cobrança recorrente
**Objetivo:** o ciclo do dinheiro funcionando sozinho: assinar, renovar, trocar, cancelar, falhar e voltar.
1. **Gateway** (se {{cobranca}} não vier travado): nota de 0 a 5 em meios aceitos na assinatura (cartão, Pix Automático, boleto); portal do cliente para trocar plano e cartão; integração com {{ferramenta}}; webhooks e documentação; recebimento em reais e prazo; custo por cobrança no preço da Etapa 4 (taxa publicada com data e fonte, ou NÃO MAPEADO).

| Opção | Forte em | Atenção |
|---|---|---|
| Stripe | Cartão e assinatura (Billing), portal do cliente, cobrança proporcional, integração nativa no Lovable | Pix e boleto na assinatura de conta brasileira: confira na fonte antes de usar |
| Mercado Pago, Asaas ou Pagar.me | Pix, boleto, cartão e recorrência no Brasil | Pix Automático está no ar desde jun/2025; confira na fonte qual já oferece na assinatura e como. Sem ele, Pix mensal por link com lembrete |
| Checkout da plataforma de infoproduto (Hotmart, Kiwify, Cakto, Ticto, Greenn) | Quem já vende ali, afiliados, checkout conhecido | Acesso liberado por webhook ou postback; troca de plano e limite por uso ficam mais limitados |

2. **Estados da assinatura** e o que o app faz em cada um:

| Estado | Quando entra | Acesso no app | E-mail |
|---|---|---|---|
| Em teste | Cadastro com teste | Tudo do plano | Boas-vindas e ativação |
| Ativa | Pagamento aprovado | Tudo do plano | Confirmação |
| Em atraso | Cobrança falhou | Tudo por uma carência [padrão da casa = 7 dias], com faixa de aviso no topo | Falha de pagamento |
| Restrita | Fim da carência | Só leitura e tela de cobrança | Último aviso |
| Cancelada | Cancelou ou fim do período pago | Volta ao grátis ou só leitura; dados guardados por prazo definido | Confirmação e pergunta de saída |

3. **Webhooks:** rota no servidor que verifica a assinatura do evento com o segredo do gateway, grava o id em webhook_events para não processar duas vezes, atualiza subscriptions e organizations e responde rápido. No Stripe, os eventos mínimos são checkout.session.completed, customer.subscription.updated, customer.subscription.deleted, invoice.paid e invoice.payment_failed; nos outros gateways e plataformas, os equivalentes da documentação oficial (aprovado, renovado, atrasado, cancelado, reembolsado, contestado). A página de "obrigado" nunca libera acesso sozinha.
4. **Trocar de plano:** subir vale na hora, com cobrança proporcional; descer vale no fim do período; limite novo menor que o uso atual bloqueia criar, nunca apaga.
5. **Cancelar:** em até 2 cliques, com pergunta de motivo opcional e uma oferta só quando fizer sentido (pausar ou descer de plano). Sem labirinto.
6. **Inadimplência:** novas tentativas automáticas do gateway, e-mails da Etapa 8 e faixa no app com botão para atualizar o pagamento.
7. Modo de teste do gateway em todas as fases; ligar o modo real é ação com "sim" no chat.

**Saída:** escolha com nota e justificativa em 3 linhas + tabela de estados + `Evento do gateway | O que muda no banco | O que o usuário vê` + regras de troca, cancelamento e atraso.

**Checkpoint:** todo estado tem caminho de volta a "ativa"; nenhum acesso liberado fora do webhook verificado.

### Etapa 8 · E-mails do ciclo de vida
**Objetivo:** levar cada conta ao momento de valor e ao pagamento sem depender de lembrar de mandar.
1. Envio transacional pelo Resend (ou o serviço que a ferramenta integrar), com domínio próprio autenticado (SPF, DKIM e DMARC) e remetente com nome de pessoa ou da marca.
2. Régua mínima:

| E-mail | Gatilho | Quando | Objetivo | CTA |
|---|---|---|---|---|
| Boas-vindas | Cadastro | Imediato | Primeiro passo | Fazer a ação de valor |
| Ativação | Sem o evento de ativação | 24 h e 72 h | Remover a trava | Voltar ao passo onde parou |
| Fim do teste | Teste acabando | 3 dias antes e no dia | Escolher plano | Assinar |
| Falha de pagamento | invoice.payment_failed ou equivalente | Imediato, dia 3 e dia 6 | Atualizar pagamento | Atualizar cartão ou pagar o Pix |
| Confirmação de assinatura ou troca | Webhook | Imediato | Recibo e próximo passo | Ir para o app |
| Cancelamento | Cancelou | Imediato | Confirmar e ouvir | Responder o motivo ou reativar |

3. Escreva cada e-mail por inteiro: assunto de até 50 caracteres, pré-cabeçalho, corpo de 50 a 120 palavras, um CTA e assinatura. Campos dinâmicos entre colchetes, como [nome] e [link]. Tom de {{marca}}.
4. Convite de membro, redefinição de senha e link mágico usam os modelos do Auth, traduzidos e com a marca.

**Saída:** a régua + os e-mails completos em blocos copiáveis.

**Checkpoint:** todo e-mail tem gatilho ligado a um evento real do app ou do gateway; nenhum promete função fora do MVP.

### Etapa 9 · Métricas do SaaS
**Objetivo:** saber toda semana se o SaaS cresce, ativa e segura clientes.
1. Painel com fórmula e fonte:

| Métrica | Fórmula | Fonte | Frequência |
|---|---|---|---|
| MRR | Soma das assinaturas ativas em valor mensal (anual ÷ 12) | subscriptions | Semanal |
| MRR novo, expansão, contração e perdido | Variação do MRR por causa | Webhooks | Mensal |
| Ativação | Contas com o evento de valor em até 7 dias ÷ cadastros | Eventos do app | Semanal |
| Conversão do teste | Contas que pagaram ÷ testes encerrados | subscriptions | Semanal |
| Churn de clientes | Cancelados no mês ÷ pagantes no início do mês | subscriptions | Mensal |
| Churn de receita | MRR perdido ÷ MRR do início do mês | subscriptions | Mensal |
| ARPA | MRR ÷ contas pagantes | subscriptions | Mensal |
| LTV | ARPA × margem bruta ÷ churn mensal de clientes | Cálculo | Mensal |
| Payback do CAC | CAC ÷ (ARPA × margem bruta), em meses | Mídia e cálculo | Mensal |

2. Eventos do app: signup, onboarding_completed, activation (o momento de valor), trial_started, subscription_started, plan_changed, subscription_canceled e payment_failed, com organization_id e plano. Pixel e rastreamento de mídia: analytics/tracking-avancado.
3. Metas: derive do preço e do custo (LTV de pelo menos 3 vezes o CAC como [padrão da casa]); sem dado próprio, a meta é HIPÓTESE e vira número real depois de 30 dias. Nada de benchmark sem fonte.
4. Onde ver: página de métricas no painel administrativo, lendo do banco; nada de copiar número à mão.

**Checkpoint:** toda métrica tem fonte no banco ou no gateway; o evento de ativação é o mesmo da Etapa 3.

### Etapa 10 · Construção por fases com prompts para a ferramenta
**Objetivo:** cada fase pequena, testável e sem quebrar a anterior.
1. **Regras de todos os prompts:**
   - Abra com contexto curto (o app, a fase, o que já existe) e termine com critério de pronto e como testar.
   - Diga o que NÃO mexer: "altere só X; preserve o resto (layout, rotas, tabelas e textos aprovados)".
   - Dados de exemplo realistas do nicho na fase 1; nada de lorem.
   - Chaves: o prompt diz o nome da variável de ambiente (por exemplo STRIPE_SECRET_KEY, STRIPE_WEBHOOK_SECRET, SUPABASE_SERVICE_ROLE_KEY, RESEND_API_KEY) e onde o dono configura; nunca o valor.
   - Uma fase por vez; teste antes da próxima; ponto de restauração (versão, commit ou histórico da ferramenta) ao fim de cada fase.
   - Erro na fase: um prompt cirúrgico com o erro exato copiado, o resultado esperado e "não mexa em mais nada".
2. **As 7 fases:**

| Fase | O que constrói | Pronto quando | Como testar |
|---|---|---|---|
| 1. Layout e navegação | Design system, todas as telas da Etapa 5 com dados de exemplo, navegação no desktop e no celular, modo escuro | Todas as rotas abrem; os 4 estados aparecem; nada de scroll horizontal em 390 px | Clicar em toda a navegação no desktop e no celular |
| 2. Banco e login | Tabelas da Etapa 6, cadastro, login, recuperação de senha, organização criada no primeiro acesso, dados reais no lugar dos exemplos | Conta nova entra e vê a organização vazia | Criar 2 contas, entrar e sair de cada uma |
| 3. Regras de acesso | RLS em todas as tabelas, papéis, convites, limites por plano no servidor | Conta A não vê nada da conta B; membro não faz ação de dono; limite bloqueia com mensagem | Abrir pela URL um item da outra conta |
| 4. Pagamento e liberação | Checkout em modo de teste, webhook verificado, estados da Etapa 7, tela de cobrança ou portal | Pagamento de teste ativa o plano; falha leva a "em atraso"; cancelamento volta ao grátis | Pagar, falhar e cancelar com os dados de teste do gateway e reenviar o mesmo webhook |
| 5. Painel administrativo | Contas, assinaturas, uso, busca, métricas da Etapa 9, registro de ações | Só o admin da plataforma entra; métricas batem com o gateway | Entrar com conta comum e ser bloqueado |
| 6. Polimento, estados e celular | Estados vazio, carregando, erro e sucesso revisados, microinterações, onboarding, e-mails da Etapa 8 | Nenhuma tela sem estado; onboarding leva ao momento de valor | Fazer no celular o caminho do cadastro ao valor, cronometrando |
| 7. Testes e publicação | Roteiro de QA da Etapa 11, variáveis de produção, monitoramento de erros, domínio | QA aprovado; publicação só com "sim" | Rodar o roteiro inteiro na versão publicada |

3. **Prompt de cada fase**, um bloco copiável por fase, neste molde:
```
CONTEXTO: <app em 2 linhas> · Fase N de 7 · Já existe: <o que as fases anteriores fizeram>
CONSTRUA: <lista objetiva da fase, com telas, tabelas, regras e textos>
PADRÃO VISUAL: <tokens e componentes da Etapa 5 que se aplicam>
NÃO MEXA: altere só <escopo da fase>; preserve layout, rotas, tabelas e textos aprovados
PRONTO QUANDO: <critério da tabela>
COMO TESTAR: <passos que o dono faz na tela>
```
4. **Ajuste por ferramenta** (recursos mudam; confira na fonte antes de usar): Lovable (integração nativa com Supabase e Stripe); Bolt.new e Replit Agent (peça a lista de arquivos alterados ao fim de cada fase); v0 (Next.js com shadcn/ui, publicação na Vercel); Claude Code e Cursor (especificação em docs/prd.md, um commit por fase e revisão com as skills skills/design/frontend-design, skills/dev/react-best-practices e skills/dev/code-reviewer). Para transformar o plano em PRD e tarefas: produto/prd-de-web-app; para o método de construção com IA em detalhe: produto/construcao-por-etapas-com-ia.

**Saída:** a tabela das fases + os 7 prompts completos, preenchidos com os dados das Etapas 3 a 9, sem lacuna para preencher.

**Checkpoint:** cada prompt funciona colado sozinho numa conversa nova da ferramenta; nenhum pede o valor de uma chave.

### Etapa 11 · QA e lançamento
**Objetivo:** abrir para clientes reais sem susto.
1. Roteiro de QA, marcado na versão publicada e não só no preview:
- [ ] Cadastro, login, link mágico, recuperação de senha e saída
- [ ] Onboarding leva ao momento de valor em até 10 minutos
- [ ] Conta A não vê dados da conta B, nem pela URL nem pela API
- [ ] Limite de cada plano bloqueia com mensagem e botão de upgrade
- [ ] Assinar, subir de plano, descer de plano, cancelar e reativar em modo de teste
- [ ] Falha de pagamento leva a "em atraso", o e-mail sai e o pagamento atualizado volta a "ativa"
- [ ] Webhook repetido não duplica nada; webhook sem assinatura válida é recusado
- [ ] Os 4 estados em toda tela com dados; modo escuro sem texto ilegível
- [ ] Celular em 390 px e telas de 768, 1280 e 1440 px sem scroll horizontal
- [ ] Console sem erros; nenhuma chave secreta no código que roda no navegador
- [ ] E-mails chegam na caixa de entrada, com a marca e os links certos
- [ ] Backup confirmado e export testado
2. Testes automatizados (nível 3 e 4): fluxos críticos com Playwright pela skill skills/dev/webapp-testing (cadastro, ação principal, upgrade, bloqueio por limite).
3. **Lançamento:**
   - Beta fechado com 5 a 10 pessoas de {{ativos}} usando de verdade, com onboarding acompanhado e 3 perguntas ao fim da primeira semana.
   - Lista do que corrigir antes de abrir, ordenada por ICE (framework produtividade/ice-de-prioridades).
   - Abertura para a audiência: e-mail, comunidade e conteúdo mostrando o app resolvendo a tarefa; tráfego pago só depois de ativação e conversão do teste medidas.
   - Meta inicial: os primeiros 10 clientes pagantes, com a conversa de cada um registrada.
   - Depois de 30 dias: leitura de ativação, conversão do teste e churn; o próximo ciclo de funções sai dos dados, não de pedido isolado.

**Saída:** roteiro de QA com status + plano de lançamento em `Semana | Ação | Meta | Responsável`.

**Checkpoint:** nada vai ao ar, nenhum domínio é ligado e nenhuma cobrança real é ativada sem "sim" no chat.

## 6. Entregável final
**ENTREGÁVEL:** plano completo do SaaS (demanda, proposta, MVP, planos, telas com wireframe em texto, design system, dados, cobrança, e-mails, métricas) + os 7 prompts de construção por fase (ou, em "executar aqui", o código construído fase a fase) + QA e lançamento. **NÃO ENTREGAR:** prompt único pedindo o app inteiro, lista de 30 funções sem corte, mockup em imagem no lugar do wireframe em texto, código sem fase e sem teste, preço de concorrente sem fonte, app publicado, conta criada em gateway ou cobrança real ativada.

Ordem fixa:
1. **Resumo** (até 5 linhas): modo, decisão da Etapa 1 com a nota, tarefa principal, planos e preço, gateway, status do contrato.
2. Contrato com status.
3. Dor, sinais de demanda e concorrentes (Etapa 1).
4. Proposta, diferencial, nome e promessa da landing (Etapa 2).
5. Escopo do MVP (Etapa 3).
6. Planos, preço, limites e custo por cliente (Etapa 4).
7. Mapa de telas, wireframes, design system e componentes (Etapa 5).
8. Dados, papéis, limites e segurança (Etapa 6).
9. Cobrança recorrente (Etapa 7).
10. E-mails do ciclo (Etapa 8).
11. Métricas e eventos (Etapa 9).
12. Fases e prompts de construção (Etapa 10).
13. QA e lançamento (Etapa 11).
14. Links em texto puro, um por linha: concorrentes → fontes de demanda → páginas oficiais de preço consultadas.
15. Riscos (até 5 linhas).
16. Handoff:
```
HANDOFF DO PROJETO
Projeto:
Etapa concluída: SaaS e micro-SaaS · <modo> · <data>
Agente: Produto
Versão e data:
Objetivo:
Entradas utilizadas:
Evidências confirmadas: <sinais FATO da Etapa 1>
Hipóteses abertas:
Decisões aprovadas: tarefa principal, planos e preço, gateway, ferramenta
Artefatos produzidos: <blocos e local de gravação>
Claims e provas pendentes:
Riscos e restrições:
Métrica principal: ativação em 7 dias e primeiros 10 pagantes
Portão de aprovação: pendente, aprovação do MVP, do preço e de cada publicação
Próximo agente: produto/construcao-por-etapas-com-ia (construção) | produto/design-system-e-layout-profissional (layout) | analytics/tracking-avancado (eventos)
Próxima ação única:
```
Destino ({{destino}}): Google Docs com uma guia por bloco (Demanda, Proposta, MVP, Planos, Telas, Dados, Cobrança, E-mails, Métricas, Construção, Lançamento); Notion com uma página por bloco e os prompts de fase como subpáginas; .md único na ordem acima; na pasta do projeto, docs/prd.md, docs/design-system.md e um arquivo por fase em docs/fases. Sem `#` nem `*` soltos em Docs ou Notion.

## 7. Autoverificação final
Marque cada item como CONCLUÍDO, PARCIAL (com o porquê e o número real) ou BLOQUEADO (com o que destrava). Corrija o que falhar antes de entregar.
- [ ] Inventário `RECEBIDO X/N` feito e todos os insumos usados.
- [ ] Pelo menos 3 sinais de demanda com fonte e "quem já paga" preenchido.
- [ ] Decisão construir, validar ou descartar com a nota de 0 a 25.
- [ ] Uma tarefa principal, momento de valor em até 10 minutos e lista de fora do MVP.
- [ ] Até 3 planos, com limite que vira regra no servidor.
- [ ] Toda tela com wireframe em texto, padrão de referência e os 4 estados.
- [ ] Tokens claro e escuro com contraste de 4,5:1 no texto; shadcn/ui e Lucide quando React ou Next.js.
- [ ] Toda tabela com organization_id, dono e política de acesso; nenhuma chave secreta no front.
- [ ] Ciclo de cobrança completo; acesso só pelo webhook verificado e processado uma vez só.
- [ ] E-mails de boas-vindas, ativação, fim do teste e falha de pagamento escritos por inteiro.
- [ ] Métricas com fórmula, fonte e evento; nenhuma meta de benchmark sem fonte.
- [ ] 7 prompts de fase com contexto, o que construir, o que não mexer, critério de pronto e como testar.
- [ ] Preços e recursos de ferramentas com "(confira na fonte antes de usar)" ou data de conferência.
- [ ] Decisões travadas respeitadas.
- [ ] Varredura de resíduos: nada de "lorem", "placeholder", "a confirmar", "TBD", notas de processo ou tags soltas. Únicos marcadores permitidos: campos dinâmicos dos e-mails, como [nome] e [link].

## 8. Limites e riscos
- **"Sim" no chat antes de:** gastar dinheiro (plano pago de ferramenta, domínio, anúncio), publicar ou fazer deploy em produção, mexer em domínio ou DNS, ligar o modo real do gateway e cobrar clientes, enviar e-mail em massa, excluir dados ou tabelas.
- **Credenciais:** nunca peça senha, token ou chave no chat. Chaves ficam em variáveis de ambiente configuradas pelo dono no painel da ferramenta ou da hospedagem; o prompt cita só o nome da variável. Login, verificação e pagamento ficam com o dono.
- **Veracidade:** nenhum número de usuários, depoimento, logo de cliente, avaliação ou métrica inventada na landing ou no plano; prova social só real. Preço de concorrente e de ferramenta só com fonte.
- **Riscos** (até 5 linhas, separados): construir antes do sinal de demanda; escopo crescendo a cada fase; limite só na tela, fácil de contornar; acesso liberado pela página de obrigado; preços e recursos de ferramentas mudando sem aviso.
- O que não puder ser feito vai para "Não executado e por quê", com o que destrava.
