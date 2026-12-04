---
title: Arquitetura de web app (as camadas explicadas para quem não programa)
description: As nove camadas de um web app - tela, regras, banco, login, pagamento, arquivos, e-mail, IA e hospedagem - explicadas com a analogia do restaurante, a proteção mínima de cada uma, qual ferramenta cobre cada camada no construtor com IA (Lovable, Bolt, v0, Replit) e no código com IA (Claude Code, Cursor) e as perguntas que escolhem a stack.
when: Use antes de escrever o PRD ou o primeiro prompt de um app, SaaS, sistema ou área de membros; quando a ferramenta pede para "conectar o Supabase" e você não sabe por quê; quando precisa decidir entre construtor com IA e código com IA; ou antes de ligar pagamento e liberação de acesso.
origin: Arquitetura em camadas de aplicações web (tela, servidor, banco e serviços externos) traduzida para infoprodutores; versão Trip Angle com a stack de referência de dez/2026
tags: [web app, arquitetura, stack, supabase, lovable, claude code, saas, produto]
author: Trip Angle
---
## O que é
Todo web app, do planner mais simples ao SaaS com assinatura, é feito das mesmas nove camadas. Quem entende as camadas escreve prompts melhores, escolhe a ferramenta certa e não deixa a porta do conteúdo pago aberta. Pense num restaurante:

| # | Camada | O que é, em uma frase | No restaurante | Exemplo no seu app | Proteção mínima |
|---|---|---|---|---|---|
| 1 | Tela (front-end) | O que a pessoa vê e toca no navegador | Salão e cardápio | Trilha do desafio, botão "Concluir" | Nunca guarda segredo: tudo o que vai para a tela qualquer pessoa pode ver |
| 2 | Regras (servidor) | O que acontece por trás: cálculos, decisões, chamadas a outros serviços | Cozinha | Calcular o resultado, liberar o acesso depois da compra | A tela pede, o servidor decide; segredos ficam aqui |
| 3 | Banco de dados | Onde os dados ficam guardados | Despensa e caderno de pedidos | Perfis, dias concluídos, acessos | Regra de acesso por linha (no Supabase, RLS) e backup |
| 4 | Login | Quem é a pessoa | Recepção que confere a reserva | E-mail e senha, link de acesso por e-mail, Google | Recuperação de senha; senha nunca guardada em texto |
| 5 | Pagamento e liberação | Quem pagou e o que pode usar | Caixa | Webhook da Hotmart ou da Kiwify, assinatura no Stripe | Webhook verificado e sem duplicar; reembolso remove o acesso |
| 6 | Arquivos e vídeo | PDFs, imagens e aulas | Depósito | PDF do método, vídeo da aula | Pasta privada, link com validade, player com domínio autorizado |
| 7 | E-mail | Mensagens automáticas | Mensageiro | Acesso, recuperar senha, lembrete do dia | Domínio verificado; envio em massa só com "sim" |
| 8 | IA | Geração dentro do app | Chef convidado que cobra por prato | Gerar o plano, comentar o registro | Chave só no servidor; limite por pessoa por dia |
| 9 | Hospedagem e domínio | Onde o app mora e o endereço dele | Prédio e endereço | app.seudominio.com.br | Segredos em variáveis de ambiente; DNS só com "sim" |

## Quem cobre cada camada
| Camada | Construtor com IA (Lovable, Bolt, v0, Replit) | Código com IA (Claude Code, Cursor) |
|---|---|---|
| Tela | Gerada pela ferramenta: React com Tailwind CSS e shadcn/ui no Lovable e no Bolt; Next.js com shadcn/ui no v0 | Next.js ou Vite/React com Tailwind CSS e shadcn/ui, escritos pela IA no seu repositório |
| Regras | Funções do backend embutido (Lovable Cloud, Bolt Cloud) ou Supabase Edge Functions; rotas de API no v0 e no Replit | Rotas de API do Next.js ou Supabase Edge Functions |
| Banco | Lovable Cloud ou Supabase próprio; Bolt Cloud ou Supabase; Supabase ou Neon pelas integrações da Vercel no v0; banco do Replit | Supabase (Postgres) |
| Login | Login embutido da ferramenta ou Supabase Auth | Supabase Auth |
| Pagamento e liberação | Integração com Stripe no Lovable; nas demais, uma função que recebe o webhook | Stripe, Mercado Pago, Asaas, Pagar.me ou o webhook da plataforma de infoproduto (Hotmart, Kiwify, Cakto, Ticto, Greenn) |
| Arquivos e vídeo | Armazenamento embutido ou Supabase Storage; vídeo em Panda Video, Bunny Stream, Vimeo ou Mux | Supabase Storage e o mesmo player de vídeo |
| E-mail | Resend, com a chave no painel de segredos da ferramenta | Resend |
| IA | Função no servidor com a chave guardada no painel de segredos | Biblioteca do provedor de IA rodando no servidor |
| Hospedagem | Publicação da própria ferramenta (Lovable, Bolt, Replit) ou Vercel (v0) | Vercel ou Netlify, ligadas ao GitHub |

Recursos de dez/2026; preços e limites de plano, confira na fonte antes de usar.

| Nível | Para quem | Vantagem | Limite |
|---|---|---|---|
| Construtor com IA | Quem não programa e quer o app no ar em semanas | Tudo num lugar, preview na hora, publicação em um clique | Menos controle; créditos por mensagem; trocar o backend embutido por um banco próprio depois não é automático |
| Código com IA | Quem abre um terminal sem medo ou tem um dev de apoio | Controle total, código e banco no seu nome, qualquer integração | Você configura contas, variáveis, publicação e testes |
| Híbrido | Quem quer começar rápido e crescer depois | Começa no construtor, sincroniza com o GitHub e segue no Claude Code ou no Cursor | Decida o banco no início: Supabase próprio facilita a passagem |

## Como aplicar
1. **Escreva o app em uma frase** e o momento de valor (o que a pessoa ganha no primeiro uso).
2. **Passe camada por camada** e marque: precisa no MVP, fica para depois ou não precisa. Um planner sem venda própria pode não ter a camada 5 no MVP; um gerador com IA não vive sem a 8.
3. **Responda às perguntas da stack** (abaixo). Cada resposta fecha uma escolha.
4. **Preencha o quadro:** `Camada | Escolha | Onde configurar | Segredo (só o nome da variável) | Fase de construção`.
5. **Confira as 5 proteções** que valem em qualquer stack.
6. **Leve o quadro** para o PRD (produto/prd-de-web-app) e para o prompt do seu tipo de produto (produto/web-app-do-zero, produto/saas-e-micro-saas, produto/area-de-membros-estilo-netflix ou produto/sistema-web-sob-medida).

## Perguntas para escolher a stack
| Pergunta | Se a resposta for | Então |
|---|---|---|
| Você ou alguém do time abre um terminal sem medo? | Não | Construtor com IA (Lovable ou Bolt para começar) |
| | Sim | Código com IA ou híbrido |
| Onde você vende hoje? | Plataforma de infoproduto | Checkout continua lá; o app libera o acesso pelo webhook |
| | Venda direta ou assinatura própria | Stripe (cartão e assinatura) ou Mercado Pago, Asaas ou Pagar.me (Pix, boleto, cartão, recorrência; Pix Automático no ar desde jun/2025) |
| O app tem vídeo pago? | Sim | Panda Video, Bunny Stream, Vimeo ou Mux com domínio autorizado; nunca vídeo do YouTube aberto |
| O app usa IA para gerar algo? | Sim | Função no servidor, limite por pessoa e custo por geração na conta do preço |
| Quer ser dono do código e do banco? | Sim | Supabase próprio e GitHub desde o primeiro dia |
| Quem mantém o app depois do lançamento? | Você sozinho | Construtor com IA e escopo pequeno |
| | Um dev parceiro | Código com IA, repositório no GitHub |
| Precisa estar na App Store ou na Play Store? | Não necessariamente | Web app instalável na tela inicial resolve a maioria dos casos; loja de apps é outro projeto |
| Qual o prazo para o primeiro aluno usar? | 2 a 4 semanas | Construtor com IA, login por e-mail e liberação pela plataforma de infoproduto |

## As 5 proteções que valem em qualquer stack
- **Segredo só no servidor:** chave de serviço do banco, chave de IA, chave de e-mail e segredo do webhook ficam em variáveis de ambiente. A chave pública do banco pode ir para a tela porque a regra de acesso protege os dados.
- **Acesso decidido no banco e no servidor**, nunca só escondendo o botão.
- **Webhook verificado e idempotente:** confere o token ou a assinatura da plataforma e não cria acesso duplicado quando o mesmo evento chega duas vezes.
- **Arquivos privados** com link de validade curta; vídeo com player protegido.
- **Backup e export:** backup do plano do banco ativo e export semanal das tabelas de acessos e perfis.

## Exemplo: desafio de 21 dias de organização financeira vendido na Kiwify
Infoprodutora não programadora, alunas que usam o celular à noite, prazo de 3 semanas.

| Camada | Escolha | Por quê |
|---|---|---|
| Tela | Lovable, navegação inferior Hoje · Trilha · Progresso · Conta | Público no celular; padrão de trilha como o do Duolingo |
| Regras | Função que marca o dia e calcula a sequência; função do webhook | Sequência não pode ser editada pela tela |
| Banco | Supabase próprio conectado ao Lovable | Quer levar o projeto para o Claude Code no segundo semestre |
| Login | Link de acesso por e-mail | Público pouco técnico; sem senha para esquecer |
| Pagamento e liberação | Checkout da Kiwify; webhook conferido pela função; reembolso remove o acesso | Já vende na Kiwify e não quer trocar |
| Arquivos | Planilha bônus em pasta privada com link de validade | Bônus não circula aberto |
| E-mail | Resend com o domínio da marca | E-mail de acesso não cai no spam; DNS mexido só com "sim" |
| IA | Fica para depois (comentário automático do dia) | Não é necessária para o momento de valor |
| Hospedagem | Publicação do Lovable em app.dominio | Um clique; domínio configurado só com "sim" |

Leitura: 7 das 9 camadas no MVP, tudo dentro de um construtor, e a única decisão difícil (banco próprio) tomada no início para não travar a mudança para o código depois.

## Erros comuns
- Colocar a chave secreta do banco, da IA ou do webhook no código da tela.
- Esconder o botão e achar que o conteúdo está protegido; quem abre a URL direto entra.
- Liberar acesso pela página de obrigado em vez do webhook.
- Webhook sem verificação: qualquer requisição falsa libera acesso.
- Usar o backend embutido sem saber que a troca para um banco próprio depois dá trabalho.
- Vídeo pago no YouTube não listado.
- Começar pelo pagamento antes do fluxo principal funcionar.
- Pedir para a ferramenta "fazer tudo" num prompt só.

## Prompt para aplicar
Preencha: ideia, publico, nivel_tecnico, onde_vende, monetizacao e recursos.

```text
Você é arquiteto de produto que explica tecnologia para quem não programa. Monte a arquitetura do meu web app pelas 9 camadas: tela, regras, banco, login, pagamento e liberação, arquivos e vídeo, e-mail, IA, hospedagem e domínio.

App em uma frase e momento de valor: {{ideia}}
Público (e se usa mais celular ou computador): {{publico}}
Meu nível técnico: {{nivel_tecnico}}
Onde vendo hoje: {{onde_vende}}
Monetização (venda avulsa, assinatura, bônus de outro produto, gratuito): {{monetizacao}}
Recursos especiais (vídeo, IA, arquivos, relatórios): {{recursos}}

1. Para cada camada: precisa no MVP, fica para depois ou não precisa, com uma frase de motivo.
2. Responda às perguntas da stack e diga se o caminho é construtor com IA (Lovable, Bolt, v0, Replit), código com IA (Claude Code, Cursor) ou híbrido.
3. Entregue o quadro Camada | Escolha | Onde configurar | Segredo (só o nome da variável) | Fase de construção.
4. Confira as 5 proteções (segredo no servidor, acesso no banco, webhook verificado e sem duplicar, arquivos privados, backup) e diga onde cada uma entra.
5. Feche com a ordem de construção em fases e a próxima ação única.
Não invente preço nem limite de plano: onde citar, escreva "confira na fonte". Nunca me peça senha, token ou chave; diga só o nome da variável e onde eu configuro.
```
