---
title: Diversidade criativa pós-Andromeda
description: Como diversificar criativos de verdade no motor de anúncios da Meta. Separa 5 eixos (conceito, ângulo, persona, formato, hook), dá a regra de distância entre peças, quantos conceitos manter por campanha, como medir a diversidade e quando renovar. Troca dez quase-cópias por conceitos que alcançam pessoas diferentes.
when: Use ao planejar a rodada de criativos de uma campanha Advantage+ ou de público amplo, quando o gasto se concentra em um ou dois anúncios, quando o CPA sobe sem mudança na oferta ou quando a conta sobe dez variações do mesmo vídeo e chama isso de teste.
origin: Publicação de engenharia da Meta sobre o Andromeda (engineering.fb.com, 2024-12-02) e prática de gestores de tráfego em 2025 e 2026; versão Trip Angle
tags: [criativos, meta ads, andromeda, diversidade criativa, advantage+, testes, escala]
author: Trip Angle
---
## O que é
**FATO:** o Andromeda é o sistema da Meta que escolhe, entre milhões de anúncios, quais entram como candidatos no leilão para cada pessoa (engineering.fb.com, 2024-12-02). Ele favorece contas com volume e diversidade de criativos, e uma nova geração foi anunciada em out/2026 (conferido em dez/2026; confira na fonte oficial antes de usar).

**Consequência prática:** com público amplo, o criativo faz o papel que a segmentação fazia. Um vídeo para a mãe que quer vender doces em casa e outro para a confeiteira que já vende e quer padronizar encontram pessoas diferentes. Dez vídeos do mesmo roteiro com hooks trocados disputam a mesma pessoa.

**HIPÓTESE (não é regra oficial):** praticantes falam numa "pontuação de similaridade criativa" que agruparia anúncios parecidos e daria entrega a um só. A Meta não publicou isso. A regra de distância abaixo vale mesmo que a pontuação não exista, porque ela aumenta a cobertura de pessoas e de motivos de compra.

## Os 5 eixos
Do que mais afasta duas peças para o que menos afasta:

| Eixo | Pergunta | Muda de verdade quando | Não conta como mudança |
|---|---|---|---|
| Conceito | Qual é a ideia central da peça? (mecanismo revelado, antes e depois, comparação, bastidor, notícia, desafio) | Outra história ou outra crença instalada | A mesma história com outra frase |
| Ângulo | Por qual motivo a pessoa compraria? | Outra dor, desejo, medo, objeção ou situação de uso | Sinônimo do mesmo motivo |
| Persona | Quem aparece e com quem fala? | Outra situação de vida, papel (quem compra para outra pessoa) ou nível de consciência | Outro ator com a mesma fala e a mesma situação |
| Formato | Como a mensagem chega? | UGC, talking head, demonstração, estático, carrossel, tela dividida, entrevista, vlog | Outra proporção, cor de legenda ou música |
| Hook | O que acontece nos 3 primeiros segundos? | Outra abertura visual e verbal | Uma palavra trocada no texto da tela |

Trocar só o hook é **iteração**: serve para espremer um vencedor (veja o prompt criativos/variacoes-de-criativo-vencedor). Diversidade começa no conceito e no ângulo.

## Regra de distância [padrão da casa]
Distância entre duas peças = número de eixos diferentes (0 a 5).

| Distância | Classe | O que fazer |
|---|---|---|
| 0 ou 1 | Quase igual (clone) | Fica uma só na campanha de escala; a outra sai ou vai para a campanha de teste |
| 2 | Variação | Útil para iterar dentro de um conceito vencedor, não conta como conceito novo |
| 3 ou mais, sem troca de conceito ou ângulo | Variação forte | Não conta como conceito |
| 3 ou mais, com conceito ou ângulo entre eles | Conceito distinto | É isso que conta como diversidade |

Cada conceito novo da rodada precisa de distância 3 ou mais contra todas as ativas, a mesma regra de variedade da casa (3 dimensões).

## Quantos conceitos por campanha [prática da casa, não regra da Meta]
| Orçamento diário da campanha | Conceitos ativos | Peças por conceito | Total de anúncios |
|---|---|---|---|
| Até 3× o CPA alvo | 3 | 1 a 2 | 3 a 6 |
| De 3× a 10× o CPA alvo | 4 a 6 | 2 a 3 | 8 a 15 |
| Acima de 10× o CPA alvo | 6 a 10 | 2 a 3 | 12 a 30 |

Estrutura que mais aparece entre praticantes em 2026: uma campanha Advantage+ de vendas por oferta e país, com orçamento de campanha e público amplo, e uma campanha separada, opcional, para testar conceitos novos. O vencedor do teste entra na campanha principal como anúncio novo; nada de editar o anúncio que já roda.

## Como medir
Ponha o código do conceito como prefixo opcional `C##__` antes do padrão de nome do anúncio `ÂNGULO__HOOK__FORMATO__PERSONA__VERSÃO` (ex.: `C03__ÂNGULO__HOOK__FORMATO__PERSONA__VERSÃO`). Assim o relatório agrupa por conceito.

| Indicador | Fórmula | Alerta [padrão da casa] |
|---|---|---|
| Conceitos com entrega | Conceitos com 10% ou mais do gasto da campanha na semana | Menos de 3 |
| Concentração | Gasto do anúncio com mais gasto ÷ gasto da campanha | Acima de 60% por 2 semanas |
| Índice de clones | Pares com distância 0 ou 1 ÷ total de pares | Acima de 20% |
| Gasto em conceitos novos | Gasto em conceitos com até 14 dias ÷ gasto da campanha | Abaixo de 10% por 2 semanas |
| Resultado por conceito | CPA, ROAS e ROAS de lucro somando as peças do conceito | Conceito acima do break-even com 3 ou mais vendas |
| Atenção por conceito | Hook rate e CTR de link do conceito | Queda de 30% sobre a média do próprio conceito |

Conferir sempre contra a venda paga no checkout (ou na UTMify), com a leitura padrão de 7 dias após o clique e 1 dia após a visualização.

## Como renovar
1. **Cadência semanal [prática]:** toda semana entram de 2 a 4 conceitos novos, conforme o orçamento e a produção.
2. **Aposente o conceito, não só o anúncio,** quando houver deterioração conjunta por 3 dias ou mais (frequência subindo, CTR caindo, CPM e CPA subindo) ou quando ele ficar 7 dias sem entrega relevante.
3. **Não pause o vencedor para abrir espaço.** Some peças novas; o sistema redistribui.
4. **Um teste por variável, com janela fixa de no mínimo 7 dias,** e nada de editar anúncio em fase de aprendizado.
5. **Corte de peça [prática]:** gasto de 1,5× o CPA alvo sem venda = alerta; 2× = pausar.
6. **Variações geradas pela plataforma** (melhorias automáticas e vídeo gerado a partir de imagem no Advantage+) contam como a mesma peça, não como conceito novo.

## Exemplo: curso de confeitaria para vender doces em casa
Situação: 9 anúncios ativos, um deles com 72% do gasto. Seis são o mesmo talking head da professora explicando a massa que não desanda, com hooks diferentes (distância 1 entre eles); dois estáticos repetem a mesma promessa em cores diferentes (distância 1); um UGC de aluna está em outro conceito.

Leitura: na prática são 2 conceitos (a massa que não desanda, em 8 peças, e o UGC da aluna) e o índice de clones é de 44% (16 de 36 pares). Rodada nova:

| Código | Conceito | Ângulo | Persona | Formato | Hook |
|---|---|---|---|---|---|
| C01 (mantém) | Mecanismo da massa | Medo de errar a receita | Iniciante | Talking head | "A massa desanda por causa de um passo que ninguém ensina" |
| C02 | Bastidor de um dia de produção | Rotina possível em casa | Mãe com filhos pequenos | Vlog | Cozinha às 6h, primeira fornada saindo |
| C03 | Desafio com forno simples | Objeção "meu forno é ruim" | Quem já tentou e desistiu | Demonstração | Forno antigo aberto, termômetro na mão |
| C04 | Comparação | Receita de internet não sai igual | Curiosa da categoria | Tela dividida | Dois bolos lado a lado, um afundado |
| C05 | Padronizar o que já vende | Ganhar tempo e repetir o ponto | Confeiteira que já vende | Entrevista | "Eu já vendia, mas cada fornada saía diferente" |

Cada conceito novo tem distância 5 contra o C01 e entre si. Os seis clones viram um (o de maior hook rate) e os outros saem da campanha de escala.

## Erros comuns
- Chamar de criativo novo o mesmo vídeo com outro hook.
- Subir 30 variações de IA do mesmo roteiro e chamar de volume.
- Abrir conjuntos com públicos diferentes para "diversificar", quando a diversidade vem do criativo.
- Pausar o vencedor para os novos gastarem.
- Julgar conceito novo em 2 dias ou com menos de 1× o CPA alvo de gasto.
- Medir só por anúncio e nunca por conceito.
- Tratar a "pontuação de similaridade" como regra oficial da Meta.

## Prompt para aplicar
Preencha: oferta, pesquisa_de_publico, criativos_ativos, orcamento_e_cpa e producao_semanal. Para a auditoria completa com plano da rodada, use o prompt criativos/auditoria-de-diversidade-criativa.

```text
Você é estrategista de criativos de performance para Meta Ads com público amplo. Aplique a diversidade criativa pós-Andromeda.

Oferta: {{oferta}}
Pesquisa de público (dores, desejos, objeções, personas): {{pesquisa_de_publico}}
Criativos ativos (nome, descrição ou transcrição, gasto e vendas): {{criativos_ativos}}
Orçamento diário e CPA alvo: {{orcamento_e_cpa}}
Produção possível por semana: {{producao_semanal}}

1. Codifique cada criativo ativo nos 5 eixos: conceito, ângulo, persona, formato, hook.
2. Calcule a distância entre os pares (número de eixos diferentes) e liste os grupos de quase iguais (distância 0 ou 1).
3. Calcule conceitos com entrega, concentração do gasto e índice de clones.
4. Diga quantos conceitos a campanha comporta pela tabela de orçamento.
5. Proponha a rodada da semana: conceitos novos com distância 3 ou mais contra todos os ativos, com código C##, ângulo, persona, formato e hook.
Rotule como HIPÓTESE tudo o que for inferência. Sem depoimento inventado.
```
