---
title: Plano de eventos e UTMs (padrão da casa)
description: Um dicionário único de eventos (nome em cada plataforma, gatilho, fonte e regra de event_id), as strings de UTM prontas para Meta, Google e TikTok e a convenção de nomes de campanha, conjunto e anúncio. Faz o Gerenciador, o GA4 e o checkout falarem a mesma língua.
when: Use ao subir um funil novo, ao instalar pixel, CAPI ou GA4, ao trocar de checkout e sempre que as vendas do Gerenciador e do checkout não baterem.
origin: Eventos padrão documentados pela Meta, pelo Google (GA4 e Google Ads) e pelo TikTok e convenção de UTMs do Google Analytics; versão Trip Angle com nomes e regras da casa
tags: [tracking, eventos, utm, nomenclatura, capi, ga4]
author: Trip Angle
---
## O que é
Um padrão só para a operação inteira: o mesmo evento tem o mesmo gatilho em todas as plataformas, cada ocorrência tem um event_id que o navegador e o servidor compartilham, e todo anúncio carrega UTMs com nome e ID. Com isso, o relatório de qualquer ferramenta pode ser cruzado com o pedido pago no checkout, que é a fonte de verdade.

Nomes de eventos e macros conferidos em dez/2026; confira na documentação de cada plataforma antes de implantar.

## Tabela de eventos da casa
| Evento da casa | Quando dispara | Meta | GA4 | TikTok | Fonte | event_id |
|---|---|---|---|---|---|---|
| PageView | Toda página carregada | PageView | page_view | PageView | Navegador | UUID por página |
| ViewContent | Página de vendas, VSL ou produto carregada | ViewContent | view_item | ViewContent | Navegador + servidor | UUID compartilhado |
| Lead | Formulário ou captura do quiz enviada | Lead | generate_lead | Lead (ou SubmitForm) | Navegador + servidor | UUID compartilhado |
| AddToCart | Produto no carrinho (e-commerce) | AddToCart | add_to_cart | AddToCart | Navegador + servidor | UUID compartilhado |
| InitiateCheckout | Checkout carregado (ou clique no botão, se a plataforma não disparar) | InitiateCheckout | begin_checkout | InitiateCheckout | Navegador + servidor | UUID compartilhado |
| AddPaymentInfo | Pagamento enviado ou Pix gerado | AddPaymentInfo | add_payment_info | AddPaymentInfo | Servidor (webhook) | `pay_<id da transação>` |
| Purchase | Pagamento aprovado | Purchase | purchase | Purchase (antigo CompletePayment) | Servidor (webhook) + navegador no obrigado | `purchase_<id da transação>` |
| Subscribe | Primeira cobrança de assinatura aprovada | Subscribe | purchase com o item da assinatura | Subscribe | Servidor (webhook) | `sub_<id da transação>` |
| LeadSubmitted / QualifiedLead | Lead e lead qualificado no WhatsApp | Conversions API for Business Messaging | evento próprio | não se aplica | Servidor (CRM) | `<estágio>_<id do contato>` |

No Google Ads, a ação de conversão primária é a compra (com transaction_id); Lead só é primária em funil de captação ou WhatsApp.

**Parâmetros mínimos**

| Parâmetro | Em quais eventos | Regra |
|---|---|---|
| value e currency | Lead com valor, InitiateCheckout, Purchase, Subscribe | currency = BRL; value do pedido, não do produto mais caro |
| content_ids, content_name, content_type | ViewContent em diante | ID do produto no checkout; nome sem dado sensível |
| transaction_id ou order_id | Purchase e Subscribe | ID da plataforma de checkout |
| em, ph, fn, ln, external_id | Servidor | Normalizados e com hash SHA-256 (e-mail em minúsculas sem espaço; telefone só dígitos com 55 e DDD) |
| fbp, fbc, IP, user agent | Servidor da Meta | fbc gerado do fbclid; capi-param-builder ajuda na captura |

## Regras de event_id
1. Uma ocorrência, um event_id. Gerado uma vez no navegador e enviado igual ao servidor pela camada de dados.
2. Eventos que nascem no webhook usam o ID da transação com prefixo, para o navegador poder repetir o mesmo valor no obrigado.
3. A Meta deduplica por nome do evento + event_id (em até 48 h, segundo a documentação); o TikTok, por event_id; o Google Ads, por transaction_id.
4. Uma fonte de servidor por plataforma. Integração nativa do checkout, UTMify e GTM server-side mandando o mesmo Purchase é contagem dupla.
5. Purchase só no pagamento aprovado. Pix e boleto contam quando compensam, não quando são gerados.

## Eventos próprios
- Nome curto, sem acento nem espaço: Title_Case na Meta e no TikTok, minúsculo no GA4 (até 40 caracteres).
- Lista da casa: `Quiz_Start`, `Quiz_Complete`, `VSL_25`, `VSL_50`, `VSL_75`, `VSL_Pitch` (chegou ao minuto do pitch), `CTA_Click`.
- Nunca resposta de quiz, sintoma ou condição de saúde no nome ou nos parâmetros (`Quiz_Diabetes` revela a condição; use `Quiz_Complete`).

## UTMs
| Parâmetro | Significado na casa | Valores |
|---|---|---|
| utm_source | Plataforma de origem | facebook, google, tiktok, youtube, email, whatsapp |
| utm_medium | Tipo de tráfego | paid_social (mídia paga em rede social: Meta, TikTok), cpc (Google Ads), crm (base própria: e-mail, WhatsApp, agente de IA), organic (bio e posts), affiliate (afiliado) |
| utm_campaign | Campanha | nome + ID por macro |
| utm_content | Anúncio | nome + ID por macro |
| utm_term | Conjunto ou grupo (no Google, a palavra-chave) | nome + ID por macro |

Strings prontas (Meta e TikTok nos parâmetros de URL do anúncio; Google no sufixo do URL final ou no modelo de acompanhamento da conta, com a marcação automática ligada):
```
META      utm_source=facebook&utm_medium=paid_social&utm_campaign={{campaign.name}}|{{campaign.id}}&utm_content={{ad.name}}|{{ad.id}}&utm_term={{adset.name}}|{{adset.id}}
GOOGLE    utm_source=google&utm_medium=cpc&utm_campaign={campaignid}&utm_content={creative}&utm_term={keyword}
TIKTOK    utm_source=tiktok&utm_medium=paid_social&utm_campaign=__CAMPAIGN_NAME__|__CAMPAIGN_ID__&utm_content=__CID_NAME__|__CID__&utm_term=__AID_NAME__|__AID__
CRM       utm_source=email (ou whatsapp)&utm_medium=crm&utm_campaign=<régua>&utm_content=<mensagem>
```
- facebook e tiktok são origens que o GA4 reconhece como rede social; com medium paid, caem em Paid Social. Grafias como meta ou FB tendem a cair em Paid Other (confira o agrupamento de canais padrão do GA4).
- Conta que já usa outra grafia (ex.: meta na Meta, ou paid_search no Google) mantém a sua até o fim do ciclo. Misturar grafias parte o relatório; paid, paid_social e cpc caem todos em mídia paga no GA4 (confira o agrupamento de canais padrão).
- O ID depois da barra mantém o relatório de pé quando alguém renomeia a campanha.
- fbclid, gclid, ttclid e ctwa_clid nunca são removidos: o script de repasse leva UTMs e click IDs até o checkout.
- Nenhum e-mail, telefone, CPF, nome ou resposta de quiz em URL.

## Convenção de nomes
| Nível | Padrão | Exemplo |
|---|---|---|
| Campanha | `PAÍS__OFERTA__OBJETIVO__FASE__AAAA-MM` | `BR__CONFEITARIA__VENDAS__TESTE-CRIATIVOS__2026-12` |
| Conjunto | `PÚBLICO__LANCE__POSICIONAMENTO` | `AMPLO__BC28__ADVANTAGE` |
| Anúncio | `ÂNGULO__HOOK__FORMATO__PERSONA__VERSÃO` | `A2__H3__UGC__P1__V2` |

- Maiúsculas, sem acento nem espaço; `__` separa campos e `-` junta palavras dentro do campo.
- Os códigos de ângulo e persona vêm da matriz de ângulos criativos (A2, P1), para o relatório mostrar qual eixo ganha.
- O nome vai para as UTMs, o GA4 e as plataformas: nada de dado pessoal, nome de cliente ou condição de saúde.
- A grafia não muda durante o ciclo. Mudou a oferta ou a promessa, é campanha nova com nome novo.

## Exemplo: curso de confeitaria com quiz → VSL
IDs fictícios, só para mostrar o formato. O anúncio `A2__H3__UGC__P1__V2` leva para:
```
https://seudominio.com.br/quiz?utm_source=facebook&utm_medium=paid_social&utm_campaign=BR__CONFEITARIA__VENDAS__TESTE-CRIATIVOS__2026-12|111&utm_content=A2__H3__UGC__P1__V2|333&utm_term=AMPLO__BC28__ADVANTAGE|222&fbclid=ABC
```

| Momento | Evento | event_id | Fonte |
|---|---|---|---|
| Abre o quiz | PageView | `pv_9c1e` | Navegador |
| Termina o quiz | Quiz_Complete | `qc_4b7d` | Navegador |
| Abre a VSL | ViewContent | `vc_2a8f` | Navegador + servidor (mesmo ID) |
| Chega ao pitch | VSL_Pitch | `vp_6d0a` | Navegador |
| Abre o checkout com as UTMs na URL | InitiateCheckout | `ic_7f3a` | Navegador + servidor (mesmo ID) |
| Pix aprovado | Purchase | `purchase_TX0001` | Webhook → servidor; obrigado repete o mesmo ID |

No webhook do pedido TX0001 aparecem as mesmas UTMs; a conciliação da semana cruza pedido pago × Purchase de cada plataforma por esse ID.

## Erros comuns
- Purchase na página de obrigado que abre sem pagar.
- Pixel nativo do checkout, UTMify e GTM server-side mandando o mesmo Purchase.
- InitiateCheckout no clique do botão e de novo no carregamento do checkout.
- Grafia trocada no meio do ciclo (Facebook, facebook, fb) partindo o relatório em três.
- utm_campaign só com o nome: renomeou, perdeu o histórico.
- Dado de saúde no nome do evento, da página ou da campanha.

## Prompt para aplicar
Preencha: funil, canais, checkout, eventos_proprios e oferta.

```text
Você é especialista em mensuração de direct response. Monte o plano de eventos e o padrão de UTMs desta operação no padrão da casa.

Funil (etapas com URL): {{funil}}
Canais de mídia: {{canais}}
Checkout e integrações nativas: {{checkout}}
Eventos próprios desejados: {{eventos_proprios}}
Oferta (para nomear campanhas): {{oferta}}

1. Tabela de eventos: evento da casa, gatilho, nome na Meta, GA4 e TikTok, fonte (navegador, servidor ou ambos) e regra de event_id.
2. Parâmetros mínimos por evento, com o que vai em hash e só no servidor.
3. Strings de UTM prontas para cada canal, com o lugar de colar.
4. Nomes de campanha, conjunto e anúncio no padrão PAÍS__OFERTA__OBJETIVO__FASE__AAAA-MM, PÚBLICO__LANCE__POSICIONAMENTO e ÂNGULO__HOOK__FORMATO__PERSONA__VERSÃO, com 3 exemplos.
5. Lista de checagem: uma fonte de servidor por plataforma, Purchase só no aprovado, UTMs chegando ao checkout.
Marque como [CONFERIR] todo nome de evento ou macro que você não confirmou na documentação. Nenhum dado pessoal em URL e nenhum dado sensível em evento.
```
