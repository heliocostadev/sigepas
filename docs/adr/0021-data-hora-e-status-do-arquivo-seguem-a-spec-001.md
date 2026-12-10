# 0021. Data, hora e status do arquivo do OLOSTECH seguem a spec 001 e a revisão dos colegas, e não a versão 18

- **Situação:** proposta em 09/12/2026.
- **Redação:** IA (Claude Code), em 09/12/2026, a partir das decisões de 09/12/2026 e da leitura do código da `dev` no
  commit `ccd5aea`.
- **Fontes:** decisões de 09/12/2026, tomadas em conversa. A versão 18 pode divergir nestes três pontos. Vale a
  medição do arquivo real de 15/09/2026. A chave do pedido não muda. A correção segue a spec 001.
  [`specs/001-importacao-fila/spec.md`](../../specs/001-importacao-fila/spec.md), aprovada em 16/11/2026: história 4,
  cenários 2 e 4, e a tabela de casos-limite. Issues https://github.com/heliocostadev/sigepas/issues/5,
  https://github.com/heliocostadev/sigepas/issues/6, https://github.com/heliocostadev/sigepas/issues/8 e
  https://github.com/heliocostadev/sigepas/issues/9. [ADR 0010](0010-chave-natural-do-pedido.md) e
  [ADR 0016](0016-porte-das-telas-e-tempo-real.md).

## Contexto

Na revisão dos PRs 1 a 3, os colegas do PAC VIII apontaram quatro defeitos na leitura do arquivo do OLOSTECH. As
correções foram feitas em `src/dominio/` e conferidas por quem apontou cada defeito. A spec 001 levou essas correções
para os casos-limite da importação. No porte de 26/11/2026, a API passou a usar as regras trazidas do SIGEPAS em Apps
Script, em `backend/src/regras/regras-do-setor.ts`. Assim, ela ficou igual à versão 18, que o setor validou. O sistema
no ar não usa `src/dominio/`. Por isso, as correções e a spec não chegaram ao site:

- a data aceitava texto depois dela: "12/09/2026/lixo" virava 12/09/2026 (issue 5).
- a hora com texto a mais virava hora válida: "10h30h" virava 10:30 (issue 5).
- a hora vazia virava 00:00 e ficava igual a uma viagem marcada para a meia-noite (issue 8).
- todo status com a palavra CANCELADO virava cancelamento, inclusive "NÃO CANCELADO" (issue 6). Pela regra de
  `src/dominio/`, "Cancelamento negado" e "Cancelamento em análise" também não podem virar cancelamento (issue 9).

Na exportação real de 15/09/2026, com 380 linhas, nenhuma hora veio vazia e só apareceram os status "Ativo" e
"Cancelado". A medição está na spec 001 e nos comentários das issues. As correções são preventivas.

O status do pedido vem de uma lista fechada do próprio OLOSTECH: só "Ativo" ou "Cancelado". O arquivo não traz outra
palavra nem a célula vazia (informação do autor, que trabalha no setor, em 10/12/2026). Por isso, o status
desconhecido só aparece se o formato do arquivo mudar ou se uma coluna vier deslocada.

A hora entra na chave do pedido ([ADR 0010](0010-chave-natural-do-pedido.md)). O cancelamento feito na fila fica
guardado pela chave. Se a chave de um pedido mudar, o cancelamento dele se perde na importação seguinte.

## Decisão

As regras da API seguem a spec 001 e as correções da revisão dos colegas, mesmo diferentes da versão 18:

1. **Data:** o texto inteiro precisa casar com o formato. Depois da data numérica, só uma hora válida é aceita. A
   linha com data não reconhecida fica fora da fila. A importação informa o número dela no Excel e o motivo.
2. **Hora:** a hora vazia entra como "sem hora", e a fila mostra "sem hora". A hora escrita fora dos formatos
   conhecidos recusa a linha, com o motivo. A chave do pedido continua calculada com a hora do Apps Script, em que o
   vazio vira 00:00. Assim, a chave de nenhum pedido aceito muda.
3. **Status:** só é cancelamento o que é reconhecido com segurança. O status que o sistema não reconhece entra como
   não cancelado e com a marca "status a conferir". A marca fica na coluna nova `status_a_conferir` da tabela
   `pedidos`.
   A fila mostra a marca, e a importação lista esses status, agrupados e com teto de quantidade e de tamanho.

## Alternativas consideradas

- **Manter a versão 18 até o setor validar a mudança:** deixa no ar defeitos já apontados e corrigidos na revisão.
  O status mal lido é o caso grave: um pedido que continua valendo aparece como cancelado.
- **Avisar o status desconhecido só na importação, sem mudar o banco:** foi a primeira escolha de 09/12/2026. Ela
  contraria o cenário 4 da história 4 da spec 001. Além disso, um cancelamento escrito de outro jeito, como
  "Cancelado." ou "CANCELADO PELO POSTO DE SAUDE", entraria como ativo sem marca na fila. O aviso some em segundos.
- **Calcular a chave com a hora vazia:** é mais simples. Mas o pedido sem hora ganha chave nova, e o cancelamento
  feito na fila se perde na importação seguinte.

## Consequências

- Nestes três pontos, o SIGEPAS em arquitetura de servidor passa a ler o arquivo de um jeito diferente do SIGEPAS em
  Apps Script versão 18. O Apps Script não muda.
- Uma migração acrescenta `status_a_conferir`, com o valor falso para os pedidos que já existem. A importação seguinte
  recalcula a marca de cada pedido do arquivo.
- O resultado da importação ganha `linhasRecusadas`, com o número e o motivo de cada linha, e `statusDesconhecidos`.
  Isso cobre em parte o item 6 da [ADR 0020](0020-o-que-as-adrs-aceitas-previam-e-ainda-nao-esta-no-ar.md). Os
  motivos de rejeição são só dois: data e hora não reconhecidas.
- Para ler os números do Excel, `lerCsv` deixou de descartar as linhas em branco. A importação pula essas linhas.
- Só "não" e "sem" negam o cancelamento, como em `src/dominio/`. "NUNCA CANCELADO" continua virando cancelamento. O
  colega apontou esse ponto na issue 6. Como o OLOSTECH só manda "Ativo" ou "Cancelado", nenhuma negação chega ao
  arquivo, e a lista não precisa crescer.
- O pedido digitado à mão continua com a regra antiga da hora (vazio vira 00:00). A tela de inclusão exige a hora.
- Um pedido aceito antes e recusado agora sai da fila na importação seguinte, como o pedido que some do arquivo. Isso
  vale, por exemplo, para a hora "10:30:00" e para a data "2026-11-27T08:00:00". O cancelamento feito na fila para
  esse pedido se perde. Se o pedido já estava num carro, o passageiro continua no carro. Na medição de 15/09/2026, a
  hora veio sempre em `HH:MM` e a data sempre por extenso. Por isso, o risco é preventivo.
- Nos carros, nas guias e nas mensagens, a hora vazia continua aparecendo como `--:--`. Só a fila mostra "sem hora".
  Na fila, o grupo dos pedidos sem hora passa a ficar por último dentro de cada cidade.
- A marca "status a conferir" aparece só na fila, como a spec pede. Quando o pedido vai para um carro, a marca não
  acompanha o passageiro.
- A seção 11.1 da spec 001, que lista as diferenças entre a spec e o sistema no ar, perdeu os quatro pontos
  corrigidos. Essa seção foi acrescentada em 27/11/2026 e não faz parte do texto aprovado.
- A matriz requisito → teste da spec 001 ainda aponta os testes de `src/dominio/`. A atualização da spec depende da
  aprovação do autor.
- `src/dominio/` continua sem uso pelo sistema no ar. As regras que valem estão em
  `backend/src/regras/regras-do-setor.ts`.
