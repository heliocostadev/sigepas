# Rastreabilidade

Este arquivo é o registro que **só cresce**: cada decisão, teste importante e deploy, com a prova ao lado. Nada é
apagado nem reescrito. A correção é uma entrada nova que cita a anterior. A ideia vem do Maestro (GHDaru, MIT), no
mesmo formato usado no projeto de estágio.

Formato de cada entrada: número, data, o que aconteceu, a prova (commit, PR, issue, ADR, saída de comando).

---

## R-0001 · 08/11/2026 · Estado do repositório antes da construção em NestJS

- Na `main`: o núcleo de domínio com `src/dominio/texto.ts` e 7 testes (commit `4223f31`).
- Em revisão, com as correções da N2 do PAC VIII:
  - Datas e horas: [PR 1](https://github.com/heliocostadev/sigepas/pull/1), commits `a3598bc` (issue 5) e `e490459`
    (issue 8).
  - Status do pedido: [PR 2](https://github.com/heliocostadev/sigepas/pull/2), commits `2262d8e` (issue 4),
    `d2f0b1f` (issue 6) e `bcc5065` (issue 9).
  - Padronização de locais: [PR 3](https://github.com/heliocostadev/sigepas/pull/3), commit `082f586` (issue 7).
- Prova: `git log` e `git branch -r --contains` de cada commit, e a linha "Refs #N" da mensagem, conferidos em
  08/11/2026.

## R-0002 · 08/11/2026 · Stack, hospedagem e testes decididos

- Decisões: NestJS, PostgreSQL com Prisma, React com Vite, AWS EC2 com Terraform e deploy pelo Systems
  Manager, sem SSH. O Vitest está no plano de construção e aguarda a aprovação da ADR 0005.
- Prova: ADRs [0002](adr/0002-back-end-em-nestjs.md), [0003](adr/0003-postgresql-com-prisma.md),
  [0004](adr/0004-front-end-em-react-com-vite.md), [0005](adr/0005-testes-com-vitest.md) e
  [0006](adr/0006-hospedagem-na-aws-com-terraform.md).

## R-0003 · 08/11/2026 · Papéis, fluxos e retorno decididos

- Decisões: papéis gestor e operador, e três fluxos (do arquivo à fila, do pedido ao carro escalado, remoção
  interna). Outra decisão: a volta segue a ida.
- Prova: ADRs [0007](adr/0007-dois-papeis-gestor-e-operador.md), [0008](adr/0008-tres-fluxos-de-negocio.md) e
  [0009](adr/0009-retorno-segue-a-ida.md).

## R-0004 · 08/11/2026 · Regras da importação decididas

- Decisões na triagem das regras da Importação: a chave natural de oito colunas com contador de ocorrência e
  o dicionário inicial. O dicionário inicial é carregado do sistema atual, sem dado pessoal. As demais regras seguem a
  recomendação da triagem até a aprovação do `spec.md` do fluxo 1.
- Prova: ADRs [0010](adr/0010-chave-natural-do-pedido.md) e [0011](adr/0011-dicionario-inicial-de-locais.md), e
  [`specs/001-importacao-fila/spec.md`](../specs/001-importacao-fila/spec.md).

## R-0005 · 08/11/2026 · Ambiente de trabalho da IA montado no repositório

- Decisão: Maestro enxuto, cinco subagentes, skills dentro do repositório, regra de idioma e ordem de
  precedência. Também foram aprovadas seis ferramentas externas depois da avaliação de 24 IAs do GitHub e de
  três repositórios indicados.
- O ambiente foi montado na branch `claude/ambiente-de-trabalho-da-ia-a1cf0a`, sem código de aplicação. Entraram o
  `CLAUDE.md`, os cinco subagentes e 23 skills (5 nossas e 18 de terceiros, com autor e licença). Entraram também
  dois hooks, modelos de issue e de PR, CI com verificação única, gitleaks, CodeQL e Dependabot. Entraram ainda a
  configuração do SonarCloud (desligado até a conta existir), esta pasta `docs/` e a spec do fluxo 1. **Ficaram de
  fora:** o Terraform (escrito com o esqueleto) e a instalação do programa `playwright-cli` (com o front-end).
- Prova: ADR [0012](adr/0012-metodo-de-trabalho-com-ia.md) e [`.claude/skills/README.md`](../.claude/skills/README.md).
  No teste de 08/11/2026, o hook `bloquear-segredo-no-commit` barrou o commit com `.env`, chave da AWS e senha de
  banco remoto. O mesmo hook liberou o endereço local do Compose. No teste em linha de comando, o `scripts/conferir-mensagens-de-commit.mjs`
  aprovou os 5 commits do PR 2 e recusou "ajustes gerais". O `verificador` conferiu o trabalho em contexto novo e
  reprovou a primeira versão por três defeitos. O job de mensagens de commit lia o merge de teste do GitHub. O hook
  não cobria o PowerShell nem `git add` e `git commit` no mesmo comando. A matriz da spec 001 estava incompleta. Os
  três defeitos foram corrigidos no mesmo dia. Na reconferência, o `verificador` aprovou com ressalvas. As ressalvas
  de texto foram corrigidas. Fica registrado que o hook não vê arquivo ignorado forçado com `git add -f` (o gitleaks
  cobre esse caso). O CI só será conferido de fato no primeiro PR desta branch.

## R-0006 · 16/11/2026 · Spec do fluxo 1 aprovada

- A spec do fluxo 1 foi lida e aprovada.
- A aprovação inclui os quatro pontos propostos pela spec:
  - o pedido ausente na importação seguinte fica marcado e não é apagado.
  - os limites são de 5 MB por arquivo e de 5 segundos por importação.
  - o arquivo enviado não é guardado.
  - a entrada é feita com e-mail e senha.
- A aprovação também fecha, conforme a recomendação, as regras da triagem da Importação que estavam sem decisão.
- Prova: [`specs/001-importacao-fila/spec.md`](../specs/001-importacao-fila/spec.md), campo "Situação".

## R-0007 · 16/11/2026 · Prova de conceito: NestJS com Vitest

- Um teste foi pedido antes da decisão entre o Vitest e o Jest (ADR 0005).
- A prova de conceito ficou fora do repositório, na pasta de rascunho da conversa. Ela tem dois serviços do NestJS
  ligados por injeção de dependência, uma rota HTTP e três testes. Os testes cobrem a injeção, a troca do serviço por
  um falso e a rota pelo Supertest.
- Versões instaladas: NestJS 12.5.1, Vitest 5.1.0, Vite 8.3.8, unplugin-swc 2.0.0, @swc/core 1.16.22,
  Supertest 7.3.2 e TypeScript 7.0.2.
- Resultado com o plugin SWC: 4 testes passaram, com cobertura de 100% e o relatório `coverage/lcov.info` gerado.
- Resultado sem o plugin SWC: os mesmos testes também passaram. Um teste extra leu os metadados do construtor
  (`design:paramtypes = [ 'RelogioService' ]`). O Vitest 5 gerou os metadados mesmo com `emitDecoratorMetadata`
  desligado e sem `tsconfig.json`. A conversa não identificou qual componente gera esses metadados.
- Tempo de execução: 1,96 s sem o plugin e 2,14 s com o plugin.

## R-0008 · 16/11/2026 · Vitest com o plugin SWC decidido

- Depois da prova de conceito (R-0007), ficou decidido: Vitest nos dois lados, com o plugin SWC no NestJS. O
  back-end também terá um teste de guarda que lê os metadados do construtor.
- Prova: ADR [0005](adr/0005-testes-com-vitest.md), agora aceita. A entrada R-0002 registrava o Vitest como pendente.

## R-0009 · 16/11/2026 · Esqueleto do sistema montado

- Branch `feat/esqueleto-do-sistema`, saída da `dev` depois do merge do PR 10.
- Back-end em NestJS, com `/saude`, `/metrics`, logs em JSON, `helmet`, CORS fechado e limite de requisições.
  Front-end em React com Vite. Docker Compose com PostgreSQL, API, telas, Prometheus e Grafana.
- TDD: os seis arquivos de teste do back-end foram escritos antes do código e falharam porque os módulos não
  existiam. Depois do código, um teste falhou por um motivo real: no Express 5, a rota inexistente recebia a etiqueta
  `{/*splat}`. O middleware de métricas foi corrigido.
- Resultado: `npm run verificar` passou com 7 testes do domínio, 19 do back-end e 3 do front-end. A cobertura do
  back-end ficou em 96,8%. Os 2 testes do banco passaram com o PostgreSQL real no Docker.
- O ambiente completo foi testado localmente. A rota `/saude` respondeu 200 com o banco disponível. O Nginx
  devolveu 404 em `/api/metrics`. O Prometheus leu a API (situação "up"), e o Grafana respondeu.
- Prova: ADR [0013](adr/0013-estrutura-e-versoes-do-esqueleto.md), proposta e aguardando
  aprovação.

## R-0010 · 17/11/2026 · Correções do esqueleto depois das conferências

- O `revisor-de-seguranca` não achou risco alto e apontou 3 riscos médios. O `verificador` reprovou a primeira versão
  pelos mesmos pontos e por outros menores. A entrada R-0009 dizia que o Nginx devolvia 404 em `/api/metrics`. Isso
  valia só para o endereço exato: `/api/metrics/` e `/api/METRICS` passavam.
- TDD: os testes das correções foram escritos antes do código. Na primeira execução, 9 testes falharam e 2 arquivos de
  teste não encontraram o código, que ainda não existia.
- Correções:
  - As métricas saíram da porta pública e foram para uma porta interna (9464).
  - A API passou a confiar em um salto de proxy, e o Nginx envia só o IP real do cliente.
  - Os logs da API e do Nginx passaram a gravar só uma lista de campos permitidos, sem query string, sem cabeçalhos e
    sem IP.
  - O validador passou a conferir `NIVEL_DE_LOG` e `PORTA_DAS_METRICAS` e a recusar `1e3` e `0x10`.
  - As telas ganharam cabeçalhos de segurança, e o Nginx passou a rodar sem permissão de administrador.
  - Entraram o `.dockerignore`, a imagem da API sem dependências opcionais, os caminhos da cobertura para o Sonar e o
    Dependabot das imagens Docker.
- Prova no ambiente local, em 17/11/2026:
  - `npm run verificar` passou, com 42 testes do back-end e 1 pulado, e cobertura de 97,5%.
  - Todas as variações de `/metrics` responderam 404 pela porta pública.
  - Um pedido com nome e telefone fictícios na query string não deixou nenhum desses dados no log da API nem no do
    Nginx.
  - O contador do limite continuou o mesmo entre um pedido direto à API e um pedido pelo Nginx (96, 95, 94). Isso
    mostra que a API conta o cliente real atrás do Nginx.

## R-0011 · 17/11/2026 · Segunda conferência do esqueleto e correções

- A segunda conferência do `verificador` provou a maior parte das correções da R-0010. Ela também mostrou três
  afirmações da R-0010 que não eram verdade:
  - A imagem da API ainda levava a linha de comando do Prisma e o TypeScript. O `--omit=peer` não tinha efeito,
    porque o lockfile marca esses pacotes como "devOptional".
  - O log de erro do Nginx ainda gravava o IP e a query string. Só o log de acesso tinha sido trocado.
  - Os cabeçalhos de segurança do Nginx se somavam aos do helmet nas respostas da API, com valores em conflito.
- TDD: os testes novos foram escritos antes do código. Dois falharam pelo motivo certo: o limite com 400 algarismos
  virava "Infinity" sem erro, e o log ainda ignorava `/metrics`. Os testes do método POST e do erro 500 no servidor de
  métricas passaram logo de cara, porque o código já se comportava assim. Eles ficaram como proteção contra regressão.
- Correções:
  - A imagem da API passou a usar `--omit=dev --omit=optional`. A pasta `node_modules` caiu de 387,7 MB
    para 114,8 MB, e o único programa que ficou foi o `pino`.
  - O log de erro do Nginx passou a registrar só os erros críticos.
  - Os cabeçalhos de segurança do Nginx passaram a valer só para as telas.
  - O validador passou a recusar números grandes demais (`Number.isSafeInteger`).
  - O Sonar passou a deixar de fora da cobertura os arquivos que só iniciam a aplicação.
  - O Dependabot passou a cobrir as imagens do `docker-compose.yml`.
  - O CI ganhou a conferência automática do Nginx: a sintaxe, o 404 de `/api/metrics` e os cabeçalhos das telas.
- Prova no ambiente local, em 17/11/2026:
  - `npm run verificar` passou, com 46 testes do back-end e 1 pulado, e cobertura de 98,75%.
  - Cada cabeçalho de segurança aparece uma vez só em `/api/saude`.
  - Um corpo de 2 MB com nome fictício na query string recebeu 413. O log do Nginx ficou sem o nome e sem o IP.
  - A conferência do Nginx do CI passou na imagem local.

## R-0012 · 17/11/2026 · Terceira conferência e segunda revisão de segurança

- O `verificador` aprovou com ressalvas. O `revisor-de-seguranca` confirmou que os três riscos médios estão corrigidos
  e não achou risco alto nem médio.
- Os dois apontaram um defeito no `backend/Dockerfile`: o comando de instalação tinha um `\n` literal no lugar da
  quebra de linha. O build funcionava por acaso. A linha foi corrigida e a imagem foi reconstruída.
- Ajustes: o `--omit=peer` saiu do `Dockerfile`, porque não tinha efeito. O `.dockerignore` passou a deixar de fora o
  `.npmrc`. O log de acesso do Nginx ganhou o código e o tempo de resposta da API. As versões de desenvolvimento da
  raiz ficaram exatas.
- As ressalvas de risco baixo ficaram registradas em `docs/seguranca/README.md`, com o momento de resolver cada uma.
  A condição do proxy de borda para o limite de requisições ficou em `docs/deploy/README.md`.
- Prova: `npm run verificar` passou, e `npm audit` não achou falha conhecida. O log do Nginx gravou
  `"GET /api/saude HTTP/1.1" 200 38 0.004 upstream=200 0.004`, sem IP e sem query string.

## R-0013 · 23/11/2026 · Instalação sem scripts dos pacotes, SonarQube Cloud e proteção da `dev`

- O SonarQube Cloud foi ligado no plano gratuito, com o projeto `heliocostadev_sigepas`. A análise
  automática rodou uma vez na `main` e apontou uma vulnerabilidade: `npm ci` sem `--ignore-scripts` (regra S6505).
  Sem essa opção, um pacote pode rodar um script próprio durante a instalação, o que é um caminho conhecido de ataque
  pela cadeia de dependências.
- Decisão: as cinco instalações (`ci.yml`, `seguranca.yml` e três linhas dos `Dockerfile`) passam a usar
  `--ignore-scripts`. Só quatro pacotes têm script de instalação: `prisma`, `@prisma/engines`, `@swc/core` e
  `fsevents`. O Prisma funciona sem o script, o SWC recebe o binário pelas dependências opcionais, e o `fsevents` só
  serve ao macOS.
- A `dev` passou a exigir a verificação "CI aprovado" para o merge, também para o administrador. Push forçado e
  exclusão da branch ficaram bloqueados.
- Prova: numa cópia separada da `dev`, `npm ci --ignore-scripts` seguido de `prisma generate`, tipos, lint, testes das
  três camadas e build passou. O back-end teve 46 testes e 1 pulado, com 98,75% de cobertura. A proteção foi conferida
  pela API do GitHub. As imagens Docker são conferidas pelo job `imagens-docker` deste PR.

## R-0014 · 23/11/2026 · Versão corrigida da `effect` por `overrides`

- No PR 12, o `npm audit` reprovou por uma falha publicada em 19/11/2026: ReDoS de severidade alta na biblioteca
  `effect` até a versão 3.22.0 (GHSA-7589-6fvf-x4pw, corrigido na 3.22.1). A `effect` entra pela linha de comando do
  Prisma (`prisma` → `@prisma/config` → `effect` 3.20.0). Todas as versões 7.x do Prisma fixam a 3.20.0.
- Decisão: o `package.json` da raiz ganhou `"overrides": { "effect": "3.22.5" }`, a versão mais recente da linha 3.22.
  No `package-lock.json`, só a entrada da `effect` mudou. Regerar o lockfile inteiro mudaria 25 versões sem relação com
  a falha, inclusive o `@types/node`.
- O `npm ls` marca a `effect` como "invalid". O mesmo acontece num lockfile gerado do zero pelo próprio npm, então é
  uma limitação do `npm ls` com `overrides` em workspaces. O `npm ci` instala a 3.22.5 sem erro.
- O `overrides` sai quando uma versão do Prisma trouxer a `effect` corrigida. A ressalva está em
  `docs/seguranca/README.md`.
- Prova: `npm ci --ignore-scripts`, `npm audit --omit=dev` e `npm audit` completo sem falha, `prisma generate` e
  `prisma validate` com a `effect` nova, `npm run verificar` (7, 46 com 1 pulado e 3 testes) e build das duas camadas.

## R-0015 · 23/11/2026 · SonarQube Cloud só em PR e na `main`

- Depois do merge do PR 12, o CI de push na `dev` falhou no job do SonarQube Cloud: "Failed to get Quality Gate
  status - Organization is not allowed to access data from non main branches". O plano gratuito analisa só a branch
  principal (`main`) e os PRs.
- Decisão: o job roda em todo PR e no push para a `main`, e não roda no push para a `dev`. A proteção da `dev` exige
  "CI aprovado" no PR, e o portão do SonarQube Cloud faz parte dele. Assim, todo código da `dev` passou pelo portão
  antes do merge.
- Consequência: o painel do SonarQube Cloud mostra a `main`, que só muda no release. A análise de cada PR fica no
  próprio PR e no SonarQube Cloud.
- Prova: o PR 12 teve a análise do SonarQube Cloud aprovada como PR nos três commits. A falha da `dev` está no CI do
  commit `5bdf705`.

## R-0016 · 24/11/2026 · Infraestrutura do deploy em Terraform

- Foram escolhidos a máquina `t3.small` e o subdomínio gratuito `sigepas.duckdns.org`, até o domínio próprio ficar
  pronto. A organização da conta da AWS só libera `us-east-2`. As decisões estão na ADR 0014, proposta.
- Entrou o Terraform em `infraestrutura/terraform/`. Ele cria o grupo de segurança só com 80 e 443 e a EC2 `t3.small`
  com IMDSv2 e disco criptografado. Cria também o IP fixo e o papel da máquina só com o Systems Manager. O OIDC do
  GitHub aceita só o ambiente `producao` do repositório, e o papel só manda comando a esta máquina.
- Entraram o Compose de produção e o Caddyfile em `infraestrutura/producao/`, com o Caddy na frente para o HTTPS.
- Entrou o script `atualizar-sistema.sh`. Ele confere o SHA e o domínio antes de usá-los e roda uma atualização por
  vez.
- Entrou o workflow `deploy.yml`, desligado até a variável `DEPLOY_HABILITADO` existir.
- O Nginx ganhou o `set_real_ip_from` do IP fixo do Caddy e passou a repassar o protocolo original do cliente.
- O CI ganhou o job "Terraform, scripts e Compose de produção". O Dependabot passou a cobrir o Terraform e o Compose
  de produção.
- O `verificador` reprovou a primeira versão por três pontos: a espera do deploy, a volta de versão e a escrita. O
  `revisor-de-seguranca` não achou risco que impeça o `apply`. Ele apontou três bloqueios para o primeiro deploy: o
  formato do `sub` do OIDC, a `main` sem proteção e o ambiente `producao` inexistente. O primeiro foi corrigido no
  código. Os outros dois ficaram como passos manuais no `docs/deploy/README.md`.
- No workflow, entraram aspas seguras no comando do Systems Manager, actions fixas por SHA e espera de até 10
  minutos. Na máquina, entraram a rotação de logs do Docker e as senhas geradas no início do boot. No Compose, o Caddy
  ganhou uma faixa de IP só dele, e o HSTS deixou de sair duplicado.
- Prova: `terraform validate` passou. O `terraform plan` com um login temporário mostrou 12 recursos a criar,
  nenhum a mudar e nenhum a apagar. Nada foi criado na AWS. O plugin da AWS ficou fixo na 6.73.0, com os códigos de
  conferência do Windows e do Linux no `.terraform.lock.hcl`.

## R-0017 · 24/11/2026 · Infraestrutura criada na AWS

- A ADR 0014 foi aceita e o `terraform apply` foi autorizado. O PR 14 entrou na `dev` antes, com as 12 verificações
  verdes, inclusive o SonarQube Cloud.
- Antes do `apply`, foram criadas duas regras no GitHub. O ambiente `producao` aceita só a `main`. A `main` exige PR e
  a verificação "CI aprovado", também para o administrador, e bloqueia push forçado e exclusão.
- O `terraform apply` criou os 12 recursos em `us-east-2`, sem erro. A máquina ficou com o IP fixo e com o IMDSv2
  obrigatório.
- O estado do Terraform tem cópia fora do repositório, na pasta de trabalho local. A cópia não tem senha: as únicas
  ocorrências de "password" e "senha" são campos vazios e o texto do script de preparação.
- O desligamento não é automático. A decisão de manter ou desligar vem depois de um aviso perto do Demo Day.
- O deploy continua desligado até o IP entrar no DuckDNS e as variáveis do repositório existirem.

## R-0018 · 24/11/2026 · Portão do SonarQube Cloud na primeira publicação

- No PR de publicação da `dev` para a `main`, todo o código contou como novo para o SonarQube Cloud. O portão reprovou
  com cobertura de 76,9% (mínimo de 80%) e nota E de segurança. Os sete problemas vinham de código anterior ao Sonar.
- Correções: o banco do CI e o banco local passaram a aceitar conexão sem senha, porque são descartáveis e só a
  própria máquina os alcança. Assim, nenhuma senha fica escrita no código (regra S6698). A produção continua com
  senha gerada na própria máquina.
- Também foram corrigidos: duas actions fixadas por SHA (S7637), duas expressões regulares sem volta atrás (S8786) e
  o git chamado pelo caminho completo no CI (S4036). Os scripts de apoio saíram da conta de cobertura, porque não
  fazem parte do sistema entregue.
- Prova: a conferência de escrita deu o mesmo resultado antes e depois da troca das expressões regulares, nos 181
  arquivos Markdown. O script de mensagens aprovou os 43 commits da publicação. `npm run verificar` passou.

## R-0019 · 26/11/2026 · Porte dos três fluxos do SIGEPAS em Apps Script

- Decisões: ADR 0015 (login com sessão no servidor) e ADR 0016 (abas viram tabelas, telas com a mesma aparência e
  tempo real por Server-Sent Events).
- Banco: uma migração versionada com as tabelas dos três fluxos. Em produção, o serviço `migracao` a aplica antes da
  API subir.
- Testes: 117 no back-end, com PostgreSQL real, e 95% das linhas; 232 no front-end, com as telas no jsdom, e 98,9%
  das linhas. Seis testes do projeto do estágio foram convertidos para o Vitest. Teste e implementação
  entraram no mesmo commit.
- Defeitos herdados do Apps Script achados pelos testes e corrigidos: o trecho da demanda digitada voltava para
  Completo; Salvar anotações desfazia a confirmação do paciente; a imagem da escala dependia de um site de fora.
- Análise: SonarQube Cloud aprovado no PR https://github.com/heliocostadev/sigepas/pull/38, com cobertura do código
  novo de 87,4% na primeira análise e os 21 apontamentos de confiabilidade e segurança corrigidos. O CodeQL apontou
  dados da página chegando ao HTML; a data e o nome do arquivo passaram a ser escapados ou remontados a partir de
  números.
- Prova no ambiente local: entrada, importação do CSV fictício, padronização de locais, montagem de carro,
  confirmação, e um cancelamento feito por fora apareceu na tela aberta sem recarregar a página.

## R-0020 · 26/11/2026 · Publicação, conferência no site, diagramas C4 e Wiki

- Publicação: PR https://github.com/heliocostadev/sigepas/pull/38 na `dev` e PR
  https://github.com/heliocostadev/sigepas/pull/39 na `main`, com todas as verificações aprovadas. O workflow Deploy
  publicou o commit `2b92aef`. Depois de o segredo do gestor inicial ser gravado, o Deploy rodou de novo e criou a
  conta.
- Prova no site, com dados fictícios: importação do CSV (128 viagens) e decisão dos locais novos. Depois, montagem de
  um carro, escala com motorista, confirmação do paciente e tempo real entre duas abas. O log do Deploy mostra os contêineres
  do Prometheus e do Grafana rodando.
- Diagramas C4 em `docs/arquitetura/`: contexto, contêineres, componentes da API e implantação na AWS, em Mermaid.
- Wiki: `scripts/montar-paginas-da-wiki.mjs` dá um nome único a cada página de `docs/` e acerta os links, porque a Wiki
  do GitHub não tem pastas. A montagem local gerou 36 páginas e o menu lateral.

## R-0021 · 27/11/2026 · Base do porte fica na versão 18 do SIGEPAS em Apps Script

- Decisão: o SIGEPAS em arquitetura de servidor fica com as regras da versão 18 do SIGEPAS em Apps Script
  (`a221c04`, de 13/11/2026), a mesma usada no porte dos três fluxos.
- As versões mais novas que tocam os três fluxos (34, 41 e a do pedido repetido) são melhorias em teste no setor. Elas
  entram neste sistema aos poucos, só depois de validadas pelo uso no setor.
- Medição feita em 27/11/2026 no repositório do SIGEPAS em Apps Script, só com leitura. Da versão 18 à 42, as mudanças
  que tocam os três fluxos somam cerca de 4.800 linhas. As versões 38, 39 e 42 tratam de WhatsApp e da Remoção
  Interna, que estão fora desta entrega.

## R-0022 · 27/11/2026 · Documentação alinhada ao sistema no ar

- Esta entrada corrige o fluxo 3 da R-0003. Decisão de 26/11/2026: a entrega tem três fluxos. O fluxo 1 vai do
  arquivo CSV do OLOSTECH à fila do dia. O fluxo 2 vai do pedido ao carro escalado, com motoristas, carros e escala.
  O fluxo 3 é a confirmação do paciente, só com a marcação de confirmado ou não confirmado e sem WhatsApp. A remoção
  interna e os transportes dentro de Joinville ficaram fora e são melhoria futura. A entrega usa só dados fictícios.
- Decisão sobre os papéis, registrada em 27/11/2026 com estas palavras: "Quem trabalha no setor manipula tudo o que
  tem no sistema. É premissa que no setor de transportes todos estejam hábeis e capazes de fazer a logística dos que
  solicitam a viagem."
- Consequência da decisão: toda a logística é de todos do setor, operador e gestor. Isso inclui importação, fila,
  carros, escala, confirmação e guias. No sistema no ar, só as seis rotas que alteram os cadastros e as configurações
  exigem o papel de gestor, com a marca `@SoGestor`. As contas nascem pelo comando `criar-conta`. Nenhuma permissão
  foi mudada no código.
- O release v1.0.0 foi publicado em 27/11/2026, a partir do commit `d7c1eef`. Nenhuma entrada anterior o registrava.
- O que mudou: a documentação pública foi conferida contra o código da `main` no commit `3dbc261`, que é o que está
  no ar. O texto que descrevia função inexistente passou a dizer que ela é planejada ou melhoria futura, sem prazo.
  O modelo de ameaça passou a citar o hash scrypt e o escape de HTML feito à mão nas telas dos fluxos. Ele também
  descreve os papéis decididos acima. A verificação com axe e o teste de ponta a ponta passaram a constar como
  planejados. Os itens de segurança com prazo "antes do release" que não foram feitos passaram a constar como pendentes depois da v1.0.0.
  O guia de instalação passou a apontar `backend/src/regras/` como o lugar das regras que rodam. Ele também diz que
  só a tela de entrada é React. As regras de Git passaram a dizer que a proteção da `main` exige o "CI aprovado" e não
  exige revisão.
- As telas também mudaram, porque prometiam função que não existe no ar. Saíram o filtro e o contador "Enviada" da
  Confirmação e Guias, a opção "Google" e o aviso do Google na padronização de locais e o botão "Importar do site" do
  calendário. Os avisos deixaram de citar a Lista de Tarefas, a aba Remoção Interna, a planilha e a `bd_motoristas`,
  e "posto" virou UBSF. Nenhuma regra de negócio nem permissão mudou. Os testes das telas foram ajustados antes de
  cada mudança.
- Ficaram para depois: o código do WhatsApp do paciente em `confirmacao-e-guias.js`, que a tela esconde, e o pedido
  digitado à mão com destino Joinville, que é gravado e não aparece em nenhuma tela.
- Prova: leitura do código em 27/11/2026. `gh api repos/heliocostadev/sigepas/branches/main/protection` mostrou a
  verificação "CI aprovado" e zero aprovações obrigatórias. `gh release view v1.0.0` mostrou a publicação às 00h13 de
  27/11/2026 (horário de Brasília) no commit `d7c1eef`.

## R-0023 · 04/12/2026 · RFC versão 2.0 publicado em docs/rfc

- O que mudou: o RFC passou a morar em `docs/rfc/README.md`, com as sete capturas das telas em
  `docs/rfc/capturas-de-tela/`. A versão 1.0, de 14/08/2026, propunha um redesenho em cinco fases e não chegou a ser
  entregue. A versão 2.0 segue o modelo de RFC do playbook e descreve o sistema publicado na v1.0.0.
- O texto foi revisado com o autor entre 03/12 e 04/12/2026, seção por seção. Os parágrafos escritos por ele na seção
  1.1 foram mantidos, com as correções que ele aprovou.
- Prova: as regras, os requisitos e os fluxos alternativos foram conferidos no código da `main`. O benchmark usou as
  páginas públicas dos fornecedores, consultadas em 03/12/2026. As capturas foram feitas no site em 03/12/2026, com a
  conta de gestor e os dados fictícios, sem gravar nada. A montagem da Wiki foi feita numa cópia local, e a página
  `rfc` saiu sem conflito de nome.

## R-0024 · 04/12/2026 · CI curto no PR só de documentação

- Problema: os PRs 59 e 60, só de texto, esperaram o CI inteiro, com testes, imagens Docker, Terraform e SonarQube
  Cloud. A proteção da `main` e da `dev` exige a verificação "CI aprovado", que junta os jobs do `ci.yml`.
- Decisão: o novo job "o que o PR muda" compara o merge de teste do PR com a branch de destino. Se todos os arquivos
  estiverem em `docs/` ou terminarem em `.md`, os jobs pesados são pulados. O "CI aprovado" continua rodando e passa,
  porque etapa pulada não reprova. O `paths-ignore` no gatilho foi descartado, porque deixaria a verificação
  obrigatória pendente e travaria o merge.
- Na dúvida, o CI roda inteiro. Isso vale para o push na `main` e na `dev` e para o PR sem arquivo alterado. Vale
  também quando o `git` falha e quando um arquivo de código é movido para `docs/`. Se a classificação falhar, o "CI
  aprovado" reprova.
- Prova: o passo de classificação foi lido direto do `ci.yml` e rodado num repositório de teste, com um merge de teste
  para cada caso. Deram "só documentação" os casos de `docs/`, de `.md` na raiz, de nome com acento e de imagem em
  `docs/`. Rodaram tudo os casos de código, de documentação com código e de código movido para `docs/`. Também
  rodaram tudo o PR vazio, o arquivo em `.github/`, o push, o PR sem merge de teste e 3.000 arquivos de código. Sem
  `--no-renames`, o código movido para `docs/` passaria como documentação. `gh api` mostrou, em 04/12/2026, que "CI
  aprovado" é a única verificação obrigatória da `main` e da `dev`. Nenhum teste lê arquivo `.md`: os nomes
  `.html.md` dos testes do estágio são só chaves que apontam para arquivos `.js`.
- Revisão: o `verificador` e o `revisor-de-seguranca` conferiram a mudança em contexto novo, sem achar risco alto ou
  médio. Por indicação do revisor, cada nome de arquivo sai no log com "- " na frente, para não virar comando do
  runner. Só o código 1 do `grep` pula os jobs, e um erro do `grep` roda tudo. A execução real no GitHub só acontece
  depois do merge, no primeiro PR só de documentação.

## R-0025 · 04/12/2026 · Versão corrigida da `cross-spawn` no lockfile

- Em 04/12/2026, o job "falhas conhecidas nas dependências (npm audit)" do workflow `seguranca.yml` reprovou nos PRs
  59 e 60, que só mudavam documentação. Exemplo:
  [execução 47343039764](https://github.com/heliocostadev/sigepas/actions/runs/47343039764). A última execução
  agendada aprovada foi a de 30/11/2026. A causa são dois alertas publicados em 30/11 e 03/12/2026, no horário de
  Brasília, para a biblioteca `cross-spawn` até a versão 7.0.6 (GHSA-ghv9-86vm-4v8m, crítico, e GHSA-m6qr-m48x-3xhh,
  alto), corrigidos na 7.1.0. Segundo os próprios alertas, as duas falhas atingem só o Windows.
- Origem: a `cross-spawn` entra pela linha de comando do Prisma (`prisma` → `@prisma/dev` → `foreground-child` →
  `cross-spawn`) e pelo ESLint. A `prisma` é dependência par opcional da `@prisma/client`. Por isso o lockfile a marca
  como "devOptional", e o `npm audit --omit=dev` a conta. A imagem da API instala com `--omit=dev --omit=optional` e
  não leva a biblioteca. A imagem de migração leva, porque roda a linha de comando do Prisma, mas as duas imagens são
  Linux. A exposição ficou na máquina de desenvolvimento com Windows, ao rodar o ESLint e a linha de comando do Prisma.
- Decisão: as duas dependências aceitam `^7.0.6`, então não foi preciso `overrides`. O comando
  `npm update cross-spawn --package-lock-only` levou a entrada do lockfile para a 7.1.2, a mais recente da linha 7,
  publicada pelo mesmo mantenedor da 7.0.6. No `package-lock.json`, só a entrada da `cross-spawn` mudou. Como não há
  exceção de versão, nada foi acrescentado às ressalvas de `docs/seguranca/README.md`.
- Prova: antes da mudança, `npm audit --omit=dev --audit-level=moderate` reprovou localmente com o mesmo alerta do CI.
  Depois dela, `npm audit --omit=dev` e `npm audit` completo passaram sem falha, e `npm ls cross-spawn` mostrou a 7.1.2
  nos dois caminhos. `npm ci --ignore-scripts` seguido de `npm run verificar` passou: 96 testes na raiz, 79 no
  back-end e 234 no front-end. Os 38 testes do back-end que usam banco ficaram pulados na máquina local e rodam no CI.
  O build das imagens fica com o job `imagens-docker` do PR.

## R-0026 · 09/12/2026 · Correções das issues 5, 6, 8 e 9 nas regras da API

- Achado: as correções das issues 5, 6, 8 e 9, apontadas pelos colegas na revisão dos PRs 1 a 3, estavam só em
  `src/dominio/`. O sistema no ar usa `backend/src/regras/regras-do-setor.ts`, que mantinha o comportamento da
  versão 18 do SIGEPAS em Apps Script. O achado veio da conferência do código para o estudo da prova de autoria.
- Decisões de 09/12/2026 ([ADR 0021](adr/0021-data-hora-e-status-do-arquivo-seguem-a-spec-001.md)): a
  versão 18 pode divergir nos três pontos, e vale a medição do arquivo real de 15/09/2026. A chave do pedido não
  muda. A correção segue a spec 001: status desconhecido marcado na fila, linha recusada com motivo e "sem hora".
- A primeira versão da correção avisava o status desconhecido só na importação. O `verificador` mostrou que ela
  contrariava a spec 001 e deixava "Cancelado." entrar como ativo sem marca. O `revisor-de-seguranca` pediu teto
  na lista de status que volta ao navegador. As duas revisões entraram antes do commit.
- Testes: os casos das quatro issues entraram nas regras, na importação com banco, na fila e no resumo da tela
  Importar CSV. Antes da correção, cada teste novo falhou pelo motivo esperado. O teste com banco confere também que o
  cancelamento feito na fila de um pedido sem hora continua depois de importar de novo.
- Prova: depois da correção, `npm run verificar` passou. Com um PostgreSQL local, os 172 testes do back-end passaram,
  com 96,1% das linhas cobertas. O front-end passou com 237 testes.
