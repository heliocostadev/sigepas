# RFC: Request for Comments. Projeto de Portfólio

**Engenharia de Software, Católica SC**

## Identificação

- **Título do Projeto:** SIGEPAS, Sistema de Gestão de Transportes de Pacientes e Servidores, em arquitetura de
  servidor
- **Linha de Projeto (Direction):** Web Apps
- **Autor:** Hélio Costa
- **Data da Proposta:** 03/12/2026
- **Versão:** 2.0

**Histórico de versões.** A versão 1.0, de 14/08/2026, foi escrita a partir dos requisitos levantados com o setor
de transportes e organizados num redesenho do fluxo de trabalho em cinco fases, capaz de atender em tempo hábil às
necessidades do setor. As cinco fases foram construídas no SIGEPAS em Apps Script, desenvolvido no Google Workspace
da Prefeitura, com acesso restrito às contas institucionais autorizadas. Elas foram aprovadas pelo setor, concluídas
entre 06/08/2026 e 01/09/2026, colocadas em produção e validadas em uso diário desde então. Para a disciplina de
Portfólio de Projeto, esse trabalho foi organizado, em 08/11/2026, em três fluxos principais, e as regras e as telas
do SIGEPAS em Apps Script foram adaptadas a uma stack compatível com a linha Web Apps. A adaptação trouxe API
própria, banco de dados relacional, testes automatizados que rodam a cada mudança, integração e entrega contínuas (CI/CD), análise estática,
observabilidade, infraestrutura como código e deploy público. O desenvolvimento foi assistido por IA, com o Claude
Code, da Anthropic, e o modelo Claude Opus 5.5. O método de trabalho com a IA está registrado na ADR 0012. Esta
versão 2.0 descreve o sistema publicado em https://sigepas.duckdns.org na versão v1.0.0, de 27/11/2026.

**Dois sistemas com o mesmo nome.** O SIGEPAS em Apps Script é o sistema em planilha que o setor de transportes usa
hoje. O SIGEPAS em arquitetura de servidor, descrito neste documento, é a mesma solução construída com API, banco de
dados relacional e deploy público, para fim acadêmico. Os dois não trocam dados, e um não substitui o outro.

| Recurso | Endereço |
|---|---|
| Repositório | https://github.com/heliocostadev/sigepas |
| Ambiente produtivo | https://sigepas.duckdns.org |
| Wiki | https://github.com/heliocostadev/sigepas/wiki |
| Release | https://github.com/heliocostadev/sigepas/releases/tag/v1.0.0 |

---

# 1. Visão do Produto e Impacto (O Problema)

## 1.1 Contexto e Problema

Atualmente, a Secretaria da Saúde tem o setor de Transporte e Logística, responsável pelo Tratamento Fora do
Domicílio (TFD), que desloca os pacientes residentes de Joinville para procedimentos médicos fora do município,
dentro do estado de Santa Catarina. Além disso, esse mesmo setor é responsável pelas remoções internas da cidade.
Entende-se como viagens todos os procedimentos fora do município, e como remoções internas, os procedimentos que
acontecem dentro da cidade.

A exigência que o setor faz para os munícipes é que façam a solicitação de transporte de forma presencial na Unidade
Básica de Saúde da Família (UBSF) mais próxima ou na própria Secretaria da Saúde, com pelo menos 36 horas de antecedência do
horário do compromisso médico.

As solicitações são registradas no sistema da prefeitura, OLOSTECH, e encaminhadas ao setor de transportes. O grande desafio
é que as informações necessárias para organizar a logística dos agendamentos estão dispersas no sistema, sem uma
estrutura que facilite a análise.

Por causa disso, o setor precisa recorrer ao Google Planilhas. Porém, o processo é extremamente trabalhoso: cada dado
relevante precisa ser copiado e colado manualmente, célula por célula. Esse retrabalho consome tempo, aumenta o risco
de erros e torna a rotina pouco eficiente.

Somente depois de reunir todas essas informações na planilha é possível ter uma visão consolidada. Com esse panorama,
cada paciente é analisado individualmente e alocado em veículos que melhor atendem às suas necessidades específicas.

**Um dia de trabalho antes do sistema.** A operadora responsável pela logística abria uma planilha para as viagens
para fora de Joinville e outra para as remoções internas. No OLOSTECH, abria cada requisição, cidade por cidade, e
copiava para a planilha os dados necessários à decisão logística, agrupados por cidade. Depois, recortava cada linha,
que corresponde a um pedido, e a colava no carro escolhido, subindo e descendo a planilha para cada paciente. Numa
terceira planilha, montava a escala: definia o primeiro motorista pela ordem do rodízio, conferia os carros que tinham
pacientes e copiava o nome de cada motorista para a planilha dos carros. Outra servidora ligava para os pacientes para
confirmar a viagem, e a operadora também ligava quando era preciso. Os encaixes de última hora eram decididos por ela
ou pelo gestor do setor. Por fim, a operadora registrava tudo de novo no OLOSTECH: cada paciente no carro, com o
veículo e o motorista. A guia gerada pelo OLOSTECH era enviada a cada motorista, um por um, como captura de tela pelo
WhatsApp. O que mais cansava era passar as mesmas informações de um lugar para outro, de forma repetitiva.

**A solução em uso hoje e os limites dela.** O gestor do setor propôs um desafio: acabar com as planilhas do jeito que
eram usadas. A resposta foi o SIGEPAS em Apps Script, construído durante o estágio a partir de junho de 2026. Ele é um
Web App do Google Apps Script com uma interface própria, para que ninguém precise mexer direto na planilha que guarda
os dados. O Apps Script foi escolhido porque mantém os dados dos pacientes, que são sensíveis, dentro do ambiente
restrito do Google Workspace da Prefeitura. O setor baixa do OLOSTECH um arquivo CSV com os pedidos do período e o importa no sistema, que organiza a fila
do dia, a montagem dos carros, a escala dos motoristas e a confirmação dos pacientes. A plataforma, porém, impõe limites que o código não contorna. O Google interrompe uma função do Apps Script quando
ela passa de seis minutos rodando. Essa é uma cota da plataforma, e o código não consegue mudar o limite. A planilha
não tem transação, chave primária nem integridade referencial. Por outro lado, o Google Workspace da Prefeitura dá
ao sistema a sua principal proteção: o Web App só abre para contas do domínio da Prefeitura e, dentro dele, só para
os e-mails autorizados numa lista. Assim, os dados dos pacientes ficam no ambiente da Prefeitura. O sistema tem
ambientes de teste e de homologação e, desde 15/09/2026, tem testes automatizados que rodam as funções reais do
código, além de um script que confere o código e o envia para cada ambiente. Esses testes, porém, rodam só
localmente: não há integração contínua, análise estática com ferramenta de mercado nem observabilidade.

**O que este projeto faz.** O SIGEPAS em arquitetura de servidor leva as regras e as telas da versão 18 do SIGEPAS
em Apps Script para uma aplicação web com API própria, banco de dados relacional, login com papéis, testes
automatizados que rodam a cada mudança, integração e entrega contínuas, análise estática, observabilidade e deploy
público. O ambiente publicado usa só dados fictícios, no formato real do arquivo do OLOSTECH. Nenhum dado real de
paciente entra no projeto. A versão em arquitetura de servidor é uma exigência da disciplina de Portfólio. Instalada num
servidor da Prefeitura, ela permitiria trabalhar com um banco de dados próprio, sem depender de uma planilha que pode
ser alterada à mão. O Quadro 1 compara como uma mudança é testada e publicada nas duas versões.

**Quadro 1. Como uma mudança é testada e publicada**

| Etapa | SIGEPAS em Apps Script | SIGEPAS em arquitetura de servidor |
|---|---|---|
| Testes automatizados | 72 arquivos de teste em Node. Eles tiram as funções reais do código e trocam a planilha por um objeto simulado (mock), que imita em memória as abas usadas pelo teste, com as mesmas colunas. Em 03/12/2026, foram 2.362 verificações, todas aprovadas. Essa versão continua em melhoria no setor | Vitest: 117 testes no back-end, com PostgreSQL real, e 232 no front-end, medidos em 26/11/2026 no PR que trouxe os três fluxos. A versão v1.0.0 foi publicada em 27/11/2026 |
| Quando os testes rodam | À mão, no computador de quem desenvolve | No computador, com `npm run verificar`, e de novo no CI, a cada pull request |
| Conferência estática | `checar.py`, um script próprio do projeto, que o script de envio roda antes de cada envio | TypeScript, ESLint, SonarQube Cloud e CodeQL, no CI |
| Cobertura mínima | Não há | 75% no back-end e 25% no front-end. Abaixo disso, o CI falha |
| Publicação | O `publicar.py` envia o código pelo clasp para o /dev do ambiente escolhido. O /exec, que o setor abre, só muda quando uma nova implantação é criada. O /dev e o /exec do mesmo ambiente gravam na mesma planilha, e um teste feito no /dev altera os dados que o /exec usa | O merge na `main` dispara o workflow Deploy, que monta as imagens e atualiza a máquina na AWS. O CI usa um banco de teste próprio, separado do banco de produção |
| Conferência final | Teste na tela, à mão, com roteiro, primeiro no ambiente de teste e depois na homologação | Teste na tela, à mão, no site publicado, com dados fictícios |
| O que barra uma versão com defeito | O envio para se o `checar.py` falhar, mas não roda os testes | Sem o "CI aprovado", a `main` não aceita o merge |

Nas duas versões, falta o teste automatizado de ponta a ponta, que abre um navegador e percorre o fluxo como um
usuário. Na versão em arquitetura de servidor, ele é melhoria futura (ADR 0020).

## 1.2 Origem da Demanda e Evidências

**Demanda externa.** O problema é do setor de transportes da Secretaria da Saúde de Joinville, órgão público onde o
autor faz estágio. As regras de negócio vieram da operação do setor e foram corrigidas pela gestão quando o sistema
errou.

**Pesquisa com usuários.** A pesquisa foi feita por observação participante: o autor trabalha dentro do setor. A
logística do dia ocupa pelo menos três pessoas. A primeira copia os pedidos do OLOSTECH para a planilha, distribui os
pacientes nos carros, devolve as informações consolidadas ao OLOSTECH e encaminha as viagens aos motoristas. A
segunda liga para os pacientes. A terceira, o gestor do setor, resolve os imprevistos e pode assumir qualquer uma das
outras funções. A principal dor observada é o retrabalho de copiar e colar dados de um sistema para outro. Três
encontros com a gestão marcaram o projeto:

- em 06/08/2026, o gestor reprovou o fluxo original, em que a escala de motoristas era pré-requisito e a alocação
  usava cartões arrastáveis. A escala passou a ser feita no fim do dia, e a alocação passou a usar uma visão de
  planilha.
- em 18/09/2026, a reunião de validação do primeiro MVP com a gestão gerou a lista de pedidos de melhoria usada no PAC
  Extensionista VIII.
- em 27/11/2026, o gestor do setor aprovou os fluxos do SIGEPAS em Apps Script e pediu que o termo de aceite fosse
  preparado para assinatura.

**Mapeamento do processo.** O processo foi mapeado com a operadora do setor, contando os passos e cronometrando o
trabalho. No processo manual, cada solicitação exige cerca de 29 ações: copiar os dados do OLOSTECH e colar na
planilha, alocar o paciente no carro, confirmar a viagem e registrar tudo de volta no OLOSTECH. Para as 98 solicitações
do dia 25/11/2026, isso soma cerca de 2.842 ações manuais. Com o SIGEPAS em Apps Script, o mesmo trabalho vai da
importação do arquivo CSV à organização da logística e ao registro no OLOSTECH, e o tempo de preparação do
planejamento do dia caiu de cerca de 5 horas para cerca de 1 hora, uma redução de cerca de 80%. O processo manual
também deixou passar, mais de uma vez, 7 pacientes alocados num veículo com capacidade para 6. As datas dessas
ocorrências não foram registradas.

**Quadro 2. As quatro fases do processo manual, para cada solicitação**

| Fase | Passos | Quantidade |
|---|---|---|
| Tirar os dados do OLOSTECH e colar na planilha | 1 a 15 | 15 |
| Alocar o paciente no carro | 16 a 22 | 7 |
| Confirmar a viagem | 23 a 25 | 3 |
| Registrar tudo de volta no OLOSTECH | 26 a 29 | 4 |
| **Total** | | **29** |

Na primeira fase, 12 dos 15 passos são copiar e colar um dado do OLOSTECH na planilha. No SIGEPAS, essa fase é
feita pela importação do arquivo CSV.

**Padrões observados na operação.** Um carro atende uma cidade, e a rota pode passar por cidade intermediária. O carro
sai uma vez, pelo compromisso mais cedo. Não há reagendamento: o paciente refaz o pedido na unidade.

**Evidência de interesse.** O setor usa no dia a dia a versão de homologação do SIGEPAS em Apps Script. As mudanças
pedidas pela gestão estão registradas com data no histórico do projeto de estágio, de junho a novembro de 2026. O
relatório da NP1 do PAC Extensionista VIII, entregue em 21/09/2026, documenta a validação com o parceiro.

## 1.3 Análise de Soluções Existentes (Benchmark)

| Solução | Público-alvo | Pontos fortes | Limitações para o caso de Joinville |
|---|---|---|---|
| Samsystem TFD (https://samsystem.app.br/tfd/) | Gestão municipal do TFD no SUS | Roteirização de viagens, alocação de veículo da frota própria ou terceirizada, escala de motoristas, confirmação de passageiros, BPA do DATASUS e trilha de auditoria | O material não cita importação de arquivo nem integração com outro sistema. Sem esse recurso, o setor teria de digitar de novo os pedidos que já estão no OLOSTECH |
| App2work (https://app2work.com.br/transporte-municipal-sus/) | Secretarias municipais de saúde, departamentos de TFD e setores de frota | Solicitações, agendamento, avisos aos pacientes na véspera, painel de motoristas e carros disponíveis, integração com o e-SUS e arquivo do BPA | O material não descreve a montagem dos carros nem a escala de motoristas. A integração citada é com o e-SUS, e não com o OLOSTECH |
| Inovadora Sistemas (https://www.inovadora.com.br/funcionalidade/transportes/) | Secretarias de saúde | Controle de veículos, motoristas, viagens e destinos, custos de frota e CNH, agendamento das viagens de TFD | O foco é a gestão da frota e dos custos. O material não descreve a alocação dos pacientes nos carros |
| E&L Gestão de Saúde (https://www.el.com.br/?page_id=1702) | Municípios, na gestão de saúde | Suíte de gestão de saúde com controle de TFD e de transporte de pacientes, integrada ao e-SUS e ao DATASUS | O transporte é um módulo de uma suíte ampla, e o material não detalha como ele funciona. A página traz a data de 2016 |

**Nota de método.** A análise usou só as páginas públicas dos fornecedores, consultadas em 03/12/2026. Não houve
teste dos produtos nem contato com os fabricantes. "O material não cita" quer dizer que a página não fala do recurso,
e não que o produto não o tenha. O MeuTFD, citado na versão 1.0, saiu da análise porque o endereço dele não respondeu
na consulta.

**Diferencial do projeto.** Há no mercado produtos que montam viagens e escalas, como a Samsystem. O SIGEPAS se
diferencia em três pontos. Ele recebe o mesmo arquivo do OLOSTECH que o setor já baixa, sem digitar os pedidos de
novo e sem exigir integração com o sistema da prefeitura. Ele segue as regras locais do setor, como a do furgão do
LACEN, a do motorista terceirizado e a do rodízio com motorista fixado. E ele é construído e documentado em código
aberto, sem custo de licença.

## 1.4 Público-Alvo

- **Operador do setor de transportes:** servidor sem formação em tecnologia da informação, que usa o sistema como
  ferramenta de trabalho durante todo o expediente, ao mesmo tempo em que atende o telefone.
- **Gestor do setor:** servidor também sem formação em tecnologia da informação. Faz a mesma logística do operador e
  é o único que altera cadastros e configurações.
- **Motoristas:** não usam o sistema. Recebem a guia do carro e a escala.
- **Pacientes:** não usam o sistema. Recebem a ligação de confirmação e dependem da viagem certa para chegar ao
  tratamento.

## 1.5 Objetivos do Projeto

### Objetivo Geral

Construir o SIGEPAS em arquitetura de servidor, com os três fluxos de trabalho do setor de transportes, publicado em
ambiente público e construído com as práticas de engenharia exigidas pela linha Web Apps.

### Objetivos Específicos

1. Importar o arquivo do OLOSTECH com identificação única de cada pedido, para que reimportar o mesmo período não
   duplique pedidos e que dois pedidos da mesma pessoa no mesmo dia não se confundam.
2. Permitir montar os carros do dia, respeitando a lotação, e formar a escala dos motoristas no fim da montagem.
3. Registrar o resultado da ligação de confirmação de cada paciente.
4. Controlar o acesso por login, com os papéis de operador e de gestor.
5. Publicar cada versão de forma automática, com testes, análise estática e métricas das requisições.

## 1.6 Métricas de Sucesso (KPIs)

| KPI | Meta | Situação |
|---|---|---|
| Cobertura de testes do back-end | 75% das linhas | 95% das linhas, com 117 testes (26/11/2026) |
| Cobertura de testes do front-end | 25% das linhas | 98,9% das linhas, com 232 testes (26/11/2026) |
| Pedido duplicado ao reimportar o mesmo período | Zero, por causa da chave natural do pedido | Coberto por teste automatizado |
| Carro com mais passageiros que a lotação | Zero | O servidor recusa a alocação que passa da lotação, e um teste automatizado confere a recusa. No processo manual, já houve 7 pacientes num veículo para 6 |
| Portão de qualidade do SonarQube Cloud | Aprovado em todo PR | Aprovado nos PRs 38 e 39, que trouxeram os três fluxos |
| Tempo de preparação do planejamento do dia | Reduzir o trabalho manual de copiar e colar | Medido só no SIGEPAS em Apps Script: de cerca de 5 horas para cerca de 1 hora, uma redução de cerca de 80%. O SIGEPAS em arquitetura de servidor não é usado no setor e não foi medido |

---

# 2. Engenharia de Requisitos

## 2.1 Personas

**Marcos, operador do setor de transportes** (persona fictícia baseada no trabalho real do setor). Começa o dia
baixando os pedidos do OLOSTECH. Passa o expediente montando os carros, fazendo a escala e atendendo o telefone. Quer
montar o dia sem perder nenhum pedido e sem refazer carros. No processo manual, gastava cerca de 5 horas copiando
dados do OLOSTECH para a planilha e refazendo carros.

**Sérgio, gestor do setor** (persona fictícia baseada no trabalho real do setor). Responde pela operação perante a
Secretaria da Saúde e pode fazer a mesma logística do operador. Quer ver, em uma tela, os carros do dia, a escala e
quem já confirmou, e quer uma operação que não dependa da memória de uma pessoa. É quem mantém os cadastros de carros, motoristas
e locais.

## 2.2 Casos de Uso Principais

1. Entrar no sistema com conta e senha.
2. Importar o arquivo CSV do OLOSTECH e revisar os locais que o sistema não reconheceu.
3. Consultar a fila do dia e montar os carros com os pedidos.
4. Editar um carro: mover ou trocar passageiros, cancelar um pedido ou desfazer o carro.
5. Formar a escala do dia e emitir a guia de cada carro.
6. Registrar o resultado da ligação de confirmação de cada paciente.
7. Manter os cadastros de carros, motoristas, locais de embarque, calendário e padronização de locais (só o gestor).

## 2.3 Requisitos Funcionais (RF)

| ID | Requisito | Fluxo |
|---|---|---|
| RF01 | O sistema deve permitir que o operador e o gestor entrem com conta e senha e saiam da sessão. | Todos |
| RF02 | O sistema deve permitir que o operador importe o arquivo CSV do OLOSTECH e veja o resultado: linhas importadas, cancelados, locais corrigidos e locais pendentes. | 1 |
| RF03 | O sistema deve padronizar a cidade e o local de cada pedido pelo dicionário de locais e sugerir correspondências para os locais pendentes. | 1 |
| RF04 | O sistema deve permitir que o operador grave a decisão sobre um local pendente no dicionário. | 1 |
| RF05 | O sistema deve permitir que o operador consulte a fila do dia: os pedidos da data que ainda não estão em nenhum carro. | 1 |
| RF06 | O sistema deve permitir que o operador inclua e edite um pedido digitado à mão. | 1 |
| RF07 | O sistema deve permitir que o operador monte um carro com pedidos da fila, escolhendo o veículo. | 2 |
| RF08 | O sistema deve permitir que o operador mova e troque passageiros entre carros, cancele um pedido e desfaça um carro, devolvendo os pedidos à fila. | 2 |
| RF09 | O sistema deve permitir que o operador forme a escala do dia, com rodízio de motoristas e motorista fixado num carro. | 2 |
| RF10 | O sistema deve gerar a guia de cada carro e a imagem da escala do dia para envio aos motoristas. | 2 |
| RF11 | O sistema deve permitir que o operador registre o resultado da ligação de cada paciente: confirmado ou não atende, com hora, quem atendeu e observação. | 3 |
| RF12 | O sistema deve atualizar as telas abertas quando outra pessoa alterar o mesmo dia. | Todos |
| RF13 | O sistema deve permitir que só o gestor altere carros, motoristas, locais de embarque, calendário e padronização de locais. | Apoio |

## 2.4 Requisitos Não Funcionais (RNF)

| ID | Requisito |
|---|---|
| RNF01 | O sistema deve ser acessível pela internet por HTTPS, com certificado válido. |
| RNF02 | A senha deve ser guardada como hash scrypt, e a sessão deve vencer com 2 horas sem uso ou 12 horas depois da entrada. |
| RNF03 | O sistema deve limitar o login a 10 tentativas por minuto por cliente. |
| RNF04 | Os logs não devem conter nome, telefone, matrícula, cabeçalhos nem endereço IP. |
| RNF05 | O sistema deve publicar métricas de requisições para o Prometheus, fora do acesso pela internet. |
| RNF06 | Cada merge na branch `main` deve publicar a nova versão sem acesso por SSH. |
| RNF07 | O banco de dados deve ser PostgreSQL, com o esquema versionado em migrações. |
| RNF08 | Duas pessoas que alteram o mesmo dia ao mesmo tempo não devem sobrescrever o trabalho uma da outra. |
| RNF09 | O sistema deve recusar arquivo com mais de 5000 linhas. |
| RNF10 | O sistema deve funcionar no Google Chrome, que é o navegador preferencial do setor. |

## 2.5 Regras de Negócio

| ID | Regra |
|---|---|
| RN01 | O pedido é identificado por oito colunas do arquivo (data, cidade, hora, local de destino, objetivo, matrícula, nome e quantidade de pessoas), com um contador para pedidos idênticos no mesmo dia, porque o OLOSTECH não envia número de pedido. |
| RN02 | O pedido com destino em Joinville não entra na fila das viagens externas. |
| RN03 | Um carro não leva mais passageiros que a lotação. O acompanhante ocupa lugar. |
| RN04 | O furgão do LACEN nunca leva paciente. |
| RN05 | O motorista terceirizado dirige só o carro dele, e o carro terceirizado só é dirigido pelo motorista dele. |
| RN06 | O segundo motorista, para a volta, só existe em carro público e deve ser servidor. |
| RN07 | A volta não é cadastrada: usa o mesmo carro da ida. |
| RN08 | Em fim de semana e feriado, a escala vale para o bloco inteiro de dias não úteis. |
| RN09 | O motorista fixado num carro não é trocado pelo rodízio. |
| RN10 | O operador e o gestor fazem toda a logística. Só o gestor altera os cadastros e as configurações. |

## 2.6 Fora do Escopo

- A remoção interna e os transportes dentro de Joinville. O sistema só tira esses pedidos da fila e mostra na escala
  os motoristas que ficam na remoção interna.
- O envio de mensagens por WhatsApp.
- A lista de tarefas de registro no OLOSTECH.
- A integração automática com o OLOSTECH. O arquivo CSV continua sendo a entrada.
- O processo administrativo do TFD: autorização, faturamento, BPA, DATASUS e ajuda de custo.
- A gestão de custos da frota e o aplicativo para motoristas.
- O uso de dados reais de pacientes no ambiente publicado.

---

# 3. Fluxos e Comportamento do Sistema

## 3.1 Fluxo Principal do Usuário

O fluxo principal vai do arquivo do OLOSTECH ao carro escalado. Ele junta o fluxo 1 (do arquivo à fila) e o fluxo 2
(do pedido ao carro escalado). O fluxo 3, a confirmação do paciente, acontece depois de o carro estar montado.

```mermaid
flowchart TD
    A[Operador baixa o CSV do período no OLOSTECH] --> B[Envia o arquivo na tela Importar CSV]
    B --> C{Todos os locais reconhecidos?}
    C -- Não --> D[Revisa os locais pendentes e grava a decisão no dicionário]
    C -- Sim --> E[Pedidos entram na fila do dia]
    D --> E
    E --> F[Seleciona pedidos da mesma cidade e escolhe o veículo]
    F --> G{Cabe na lotação?}
    G -- Não --> F
    G -- Sim --> H[Carro montado]
    H --> I[Forma a escala do dia: motorista de cada carro]
    I --> J[Guia do carro e escala para enviar aos motoristas]
    H --> K[Liga para cada paciente e marca confirmado ou não atende]
```

## 3.2 Fluxos Alternativos

| Situação | Comportamento do sistema |
|---|---|
| Arquivo com mais de 5000 linhas | O servidor recusa o arquivo. |
| Linha sem data válida | A linha não entra na importação. Hoje ela não aparece no resultado, e o relatório das linhas rejeitadas com o motivo é melhoria futura. |
| Pedido cancelado no OLOSTECH | O pedido é contado entre os cancelados e aparece marcado como cancelado na fila. |
| Local sem correspondência no dicionário | O pedido entra, e o local fica pendente para revisão. Não impede a importação. |
| Mesmo período importado de novo | O pedido é atualizado pela chave natural, sem duplicar. |
| Seleção maior que a lotação do carro | O servidor recusa a alocação. |
| Paciente posto no furgão do LACEN | O servidor recusa. |
| Motorista terceirizado em outro carro | O servidor recusa e mostra o motivo. |
| Carro desfeito | Os pedidos voltam para a fila do dia. |
| Duas pessoas montando o mesmo dia | Uma trava do banco por dia faz as gravações acontecerem uma de cada vez. A outra tela recarrega o dia. |
| Operador tenta alterar Configurações | A API responde 403 e não grava. |
| Sessão vencida | A API responde 401, e a pessoa entra de novo. |
| Mais de 10 tentativas de login por minuto | A API responde 429. |

---

# 4. Mockups e Experiência do Usuário (UX)

As telas não foram desenhadas do zero. O HTML, o CSS e o JavaScript das telas do SIGEPAS em Apps Script, usadas
pelo setor, foram trazidos com a mesma aparência. Cada chamada ao Apps Script virou uma chamada à API. As
telas podem ser vistas no ambiente produtivo, com dados fictícios.

## 4.1 Fluxo de Navegação

Depois do login, as seis telas ficam numa mesma página, em abas. A ordem das abas segue o trabalho do dia.

```mermaid
flowchart LR
    L[Tela de entrada: login] --> A[Página do sistema, com seis abas]
    A --> I[Importar CSV]
    A --> V[Viagens Externas]
    A --> C[Confirmação e Guias]
    A --> E[Escala de Viagens]
    A --> S[Escala para Enviar]
    A --> G[Configurações]
    I -.-> V -.-> C
    V -.-> E -.-> S
```

## 4.2 Telas

| Tela | O que faz | Ações principais |
|---|---|---|
| Entrada | Login e acesso às telas | Entrar e sair |
| Importar CSV | Recebe o arquivo do OLOSTECH | Enviar o arquivo, revisar os locais pendentes |
| Viagens Externas | Fila do dia e carros montados | Montar, editar e desfazer carros, cancelar e digitar pedidos |
| Confirmação e Guias | Pacientes de cada carro e guia do motorista | Marcar confirmado ou não atende, gerar a guia |
| Escala de Viagens | Formação da escala do dia | Distribuir os motoristas, fixar motorista num carro |
| Escala para Enviar | Escala do dia no formato da planilha oficial do setor | Consultar a escala e baixar a imagem dela |
| Configurações | Cadastros e calendário | Alterar carros, motoristas, locais, calendário e padronização (só gestor) |

### Capturas das telas

As capturas foram feitas em 03/12/2026 no ambiente produtivo, https://sigepas.duckdns.org, com a conta de gestor e
com os dados fictícios de demonstração. Nenhum dado real de paciente aparece nas imagens.

**Figura 1. Importar CSV.** Envio do arquivo do OLOSTECH e acesso à revisão dos locais.

![Tela Importar CSV](https://raw.githubusercontent.com/heliocostadev/sigepas/main/docs/rfc/capturas-de-tela/01-importar-csv.jpg)

**Figura 2. Viagens Externas, fila do dia.** Pedidos agrupados por cidade e por horário, com o resumo da fila e o
aviso da viagem do LACEN.

![Tela Viagens Externas com a fila do dia](https://raw.githubusercontent.com/heliocostadev/sigepas/main/docs/rfc/capturas-de-tela/02-viagens-externas-fila-do-dia.jpg)

**Figura 3. Viagens Externas, carro montado.** Carro de 27/11/2026 com a lotação, a ocupação, o motorista e a
passageira confirmada.

![Tela Viagens Externas com um carro montado](https://raw.githubusercontent.com/heliocostadev/sigepas/main/docs/rfc/capturas-de-tela/03-viagens-externas-carro-montado.jpg)

**Figura 4. Confirmação e Guias.** Pacientes de cada carro, com os botões para ligar e os totais de confirmados e de
não atende.

![Tela Confirmação e Guias](https://raw.githubusercontent.com/heliocostadev/sigepas/main/docs/rfc/capturas-de-tela/04-confirmacao-e-guias.jpg)

**Figura 5. Escala de Viagens.** Formação do dia, com a ordem proposta pelo rodízio. A ordem só vale depois de
gravada.

![Tela Escala de Viagens](https://raw.githubusercontent.com/heliocostadev/sigepas/main/docs/rfc/capturas-de-tela/05-escala-de-viagens.jpg)

**Figura 6. Escala para Enviar.** Escala de 27/11/2026 no formato da planilha oficial do setor.

![Tela Escala para Enviar](https://raw.githubusercontent.com/heliocostadev/sigepas/main/docs/rfc/capturas-de-tela/06-escala-para-enviar.jpg)

**Figura 7. Configurações.** Cadastro da frota, que só o gestor altera.

![Tela Configurações](https://raw.githubusercontent.com/heliocostadev/sigepas/main/docs/rfc/capturas-de-tela/07-configuracoes.jpg)

## 4.3 Fluxo de Interação: montar um carro

1. O operador abre Viagens Externas e escolhe a data.
2. Seleciona os pedidos de uma cidade na fila do dia.
3. Escolhe o veículo, da frota pública ou terceirizada.
4. Confirma a montagem. O carro aparece na lista, e os pedidos saem da fila.
5. As outras telas abertas no mesmo dia recarregam sozinhas.

## 4.4 Feedback Inicial de Usuários

O gestor do setor reprovou, em 06/08/2026, a alocação por cartões e pediu a visão de planilha, que é a usada hoje. Na
mesma conversa, corrigiu regras assumidas de forma errada. O furgão do LACEN nunca leva paciente. O carro terceirizado
pode existir sem motorista, mas o motorista terceirizado não existe sem o carro dele.

---

# 5. Arquitetura do Sistema

O detalhe de cada nível está em `docs/arquitetura/` do repositório e na Wiki.

## 5.1 Diagrama C4

### Nível 1: Contexto

```mermaid
C4Context
    title Diagrama de contexto do SIGEPAS em arquitetura de servidor

    Person(operador, "Operador do setor de transportes", "Importa as solicitações, monta os carros, escala os motoristas e registra a confirmação dos pacientes.")
    Person(gestor, "Gestor do setor de transportes", "Faz a mesma logística do operador e altera os cadastros e as configurações.")

    System(sigepas, "SIGEPAS", "Sistema de Gestão de Transportes de Pacientes e Servidores, publicado em https://sigepas.duckdns.org.")

    System_Ext(olostech, "OLOSTECH", "Sistema da Prefeitura onde as UBSF registram os pedidos de transporte. Exporta as solicitações em CSV.")
    System_Ext(github, "GitHub", "Guarda o código, roda o CI e publica as imagens Docker.")
    System_Ext(aws, "AWS", "Hospeda a máquina EC2 e recebe os comandos de atualização pelo Systems Manager.")

    Rel(operador, olostech, "Exporta as solicitações do período em CSV de", "Navegador")
    Rel(operador, sigepas, "Importa o CSV, monta carros e confirma pacientes em", "HTTPS")
    Rel(gestor, sigepas, "Faz a logística do dia e altera cadastros e configurações em", "HTTPS")
    Rel(github, aws, "Manda a máquina baixar a nova versão por meio de", "OIDC e Systems Manager")
    Rel(aws, sigepas, "Executa os contêineres de", "Docker Compose")
```

### Nível 2: Contêineres

```mermaid
C4Container
    title Diagrama de contêineres do SIGEPAS

    Person(usuario, "Operador ou gestor", "Usa o sistema pelo navegador.")

    System_Boundary(sigepas, "SIGEPAS") {
        Container(caddy, "Proxy de entrada", "Caddy 2.11", "Recebe o HTTPS e renova o certificado do Let's Encrypt.")
        Container(web, "Servidor das telas", "Nginx 1.29", "Entrega as telas e repassa /api/ para a API.")
        Container(telas, "Telas no navegador", "React 19, JavaScript, Vite", "Tela de entrada e as seis telas dos três fluxos.")
        Container(api, "API", "Node 24, NestJS 12, TypeScript", "Regras de negócio, login e eventos de tempo real.")
        Container(migracao, "Migração do banco", "Prisma 7", "Aplica as migrações versionadas antes de a API subir.")
        ContainerDb(banco, "Banco de dados", "PostgreSQL 16", "Pedidos, viagens, passageiros, cadastros, escala, contas e sessões.")
        Container(prometheus, "Coletor de métricas", "Prometheus 3.7", "Lê as métricas da API a cada 15 segundos.")
        Container(grafana, "Consulta de métricas", "Grafana 12.3", "Consulta as métricas. Acesso só pela própria máquina.")
    }

    Rel(usuario, caddy, "Abre o sistema por", "HTTPS")
    Rel(caddy, web, "Repassa as requisições para", "HTTP")
    Rel(web, telas, "Entrega HTML, CSS e JavaScript de", "HTTP")
    Rel(telas, api, "Chama as ações do sistema em /api/ por", "JSON sobre HTTPS")
    Rel(api, telas, "Avisa que um dia mudou por", "Server-Sent Events")
    Rel(api, banco, "Lê e grava em", "SQL, Prisma")
    Rel(migracao, banco, "Cria e altera as tabelas de", "SQL")
    Rel(prometheus, api, "Lê o contador de requisições de", "HTTP, porta interna 9464")
    Rel(grafana, prometheus, "Consulta as séries de", "PromQL")
```

### Nível 3: Componentes da API

```mermaid
C4Component
    title Diagrama de componentes da API do SIGEPAS

    Container(telas, "Telas no navegador", "React 19, JavaScript", "Chamam a API e escutam o canal de eventos.")
    ContainerDb(banco, "Banco de dados", "PostgreSQL 16", "Tabelas dos três fluxos, contas e sessões.")

    Container_Boundary(api, "API (NestJS 12)") {
        Component(guarda, "Guarda de sessão", "NestJS Guard", "Confere o cookie em toda rota e barra o operador nas rotas só do gestor.")
        Component(autenticacao, "Autenticação", "Controlador e serviço", "Entrar, sair e dizer quem está na sessão.")
        Component(importacao, "Importação", "Controlador e serviço", "Lê o CSV, padroniza os locais e grava os pedidos. Fluxo 1.")
        Component(operacao, "Operação do dia", "Controlador e serviço", "Fila, montagem e edição dos carros e confirmação. Fluxos 2 e 3.")
        Component(escala, "Escala", "Controlador e serviço", "Formação do dia e motoristas nos carros. Fluxo 2.")
        Component(cadastros, "Cadastros", "Controlador e serviço", "Motoristas, veículos, locais, calendário e padronizações.")
        Component(regras, "Regras do setor", "TypeScript puro", "Normalização de texto, chave do pedido, datas e horas.")
        Component(eventos, "Tempo real", "Serviço SSE", "Publica um aviso a cada gravação.")
        Component(prisma, "Acesso ao banco", "Prisma 7", "Cliente gerado a partir do schema.prisma.")
    }

    Rel(telas, guarda, "Envia cada chamada com o cookie da sessão para", "JSON sobre HTTPS")
    Rel(guarda, autenticacao, "Confere a sessão por meio de", "chamada interna")
    Rel(guarda, operacao, "Libera a chamada para", "chamada interna")
    Rel(importacao, regras, "Normaliza locais e calcula a chave do pedido com", "chamada interna")
    Rel(operacao, regras, "Converte datas e horas com", "chamada interna")
    Rel(operacao, eventos, "Avisa que um dia mudou por meio de", "chamada interna")
    Rel(eventos, telas, "Entrega o aviso para", "Server-Sent Events")
    Rel(importacao, prisma, "Grava pedidos e padronizações por meio de", "chamada interna")
    Rel(operacao, prisma, "Grava viagens e passageiros por meio de", "chamada interna")
    Rel(prisma, banco, "Executa as consultas em", "SQL")
```

Escala e Cadastros seguem o mesmo desenho de Importação e Operação: passam pela guarda, usam as regras do setor,
gravam pelo Prisma e avisam o Tempo real.

## 5.2 Modelo de Dados

O banco é PostgreSQL 16, com o esquema em `backend/prisma/schema.prisma` e migrações versionadas. Cada aba da planilha
usada pelos três fluxos virou uma tabela. Só duas ligações têm chave estrangeira no banco: a sessão pertence a uma
conta, e o passageiro pertence a uma viagem. As outras ligações são feitas por valor, como no sistema de origem: o
passageiro guarda a chave do pedido, e a viagem guarda a placa e o nome do motorista.

```mermaid
erDiagram
    CONTA ||--o{ SESSAO : "tem"
    VIAGEM ||--|{ PASSAGEIRO : "leva"
    PEDIDO ||--o| PASSAGEIRO : "chave do pedido"
    VEICULO ||--o{ VIAGEM : "placa"
    MOTORISTA ||--o{ VIAGEM : "nome do motorista"
    MOTORISTA ||--o{ ESCALA_DO_DIA : "posição no dia"
    VEICULO ||--o{ FROTA_DO_DIA : "disponível no dia"
    PADRONIZACAO_DE_LOCAL ||--o{ PEDIDO : "padroniza cidade e local"

    CONTA { int id string papel }
    SESSAO { string id "SHA-256 do token" }
    PEDIDO { string chave "oito colunas e contador" string data string cidade string hora }
    VIAGEM { string id string data string placa string motorista string horaSaida }
    PASSAGEIRO { string chaveDoPedido string statusConfirmacao }
    VEICULO { string placa string tipo int capacidade string propriedade }
    MOTORISTA { string nome string vinculo string placaVinculada }
    ESCALA_DO_DIA { string data string motorista }
    FROTA_DO_DIA { string data string placa }
    PADRONIZACAO_DE_LOCAL { string chave }
```

Também existem as tabelas `importacoes` (cada envio de arquivo), `cancelamentos_na_fila`, `locais_de_embarque` e
`dias_nao_uteis`.

## 5.3 Principais Componentes

- **API em NestJS:** um controlador e um serviço por assunto (importação, operação, escala, cadastros e autenticação).
  Cada função do Apps Script usada pelas telas virou uma rota `POST /api/<assunto>/<ação>`.
- **Regras do setor:** TypeScript puro, sem framework e sem banco, testado sozinho.
- **Autenticação:** sessão guardada no banco, com cookie `__Host-` HttpOnly e papéis de operador e de gestor.
- **Tempo real:** Server-Sent Events avisam as telas abertas que um dia mudou.
- **Persistência:** PostgreSQL com Prisma, e uma trava por dia (`pg_advisory_xact_lock`) no lugar do LockService do
  Apps Script.
- **Observabilidade:** logs em JSON sem dado pessoal, métricas no Prometheus e consulta no Grafana.

## 5.4 Stack Tecnológica

| Tecnologia | Por que foi escolhida |
|---|---|
| NestJS 12 com TypeScript, no Node 24 | Foi preferido ao Fastify, que é mais leve, por três motivos: o mercado pede mais o NestJS, o RFC do tema anterior já o citava e o professor elogiou essa escolha. |
| PostgreSQL 16 | O domínio é relacional: pedidos, viagens, passageiros, motoristas e escala. A linha Web Apps proíbe SQLite e H2. |
| Prisma 7 | Mantém o esquema num arquivo, com migrações versionadas, e parametriza as consultas por padrão. |
| React 19 com Vite | Framework moderno, item desejável da linha. O React ficou com a tela de entrada, e o Vite empacota também as seis telas trazidas do Apps Script. |
| Vitest, Supertest e jsdom | Um só executor de testes nos dois lados. Os testes da API rodam com banco PostgreSQL real. |
| AWS EC2 com Terraform | A linha exige deploy público e proíbe Vercel, Netlify, Firebase e Render. O Terraform guarda a infraestrutura no repositório. |
| Docker Compose, Caddy e Nginx | Sobem os sete contêineres numa máquina `t3.small`. O Caddy obtém e renova o certificado HTTPS. |
| GitHub Actions e Systems Manager | CI em todo PR e deploy a cada merge na `main`, com credencial temporária por OIDC e sem SSH. |
| SonarQube Cloud, CodeQL e gitleaks | Análise estática, análise de segurança do código e busca de segredos no histórico. |
| Prometheus e Grafana | Coleta e consulta das métricas de requisições da API. |

As decisões estão registradas como ADRs em `docs/adr/` do repositório.

---

# 6. Segurança e Privacidade

- **Autenticação:** senha com hash scrypt, sessão no servidor e cookie `__Host-`, HttpOnly, Secure e SameSite=Strict.
  O banco guarda só o SHA-256 do código da sessão.
- **Autorização:** a guarda de sessão roda antes de toda rota. As seis rotas de Configurações recusam o operador.
- **OWASP Top 10:** consultas parametrizadas pelo Prisma, gravação só com corpo JSON (proteção contra CSRF), limite de
  requisições, cabeçalhos de segurança (helmet e HSTS) e política de segurança de conteúdo no Nginx.
- **Rede:** a máquina abre só as portas 80 e 443. O banco, o Prometheus e o Grafana não saem da máquina.
- **Segredos:** nenhuma chave entra no repositório. O gitleaks confere o histórico em todo PR.

## 6.1 Privacidade e LGPD

- **Dados tratados:** o arquivo do OLOSTECH traz nome, matrícula, data de nascimento, telefones, endereço e
  acompanhante do paciente, além do destino e do objetivo da viagem. É dado pessoal sensível, porque é dado de saúde
  ligado a pessoa identificada (LGPD, art. 5º, II).
- **Dados no ambiente publicado:** só dados fictícios, no formato real do arquivo. Nenhum dado real de paciente entra
  no repositório, nos testes ou no ambiente publicado.
- **Armazenamento:** PostgreSQL na máquina EC2, região `us-east-2` da AWS. Ainda não há cópia de segurança do banco.
- **Logs:** gravam só o identificador, o método, o caminho sem parâmetros e o código de resposta.
- **Remoção e retenção:** o sistema ainda não tem prazo de retenção nem rotina de remoção a pedido do titular. Antes de
  qualquer uso com dados reais, seria preciso definir com o setor a base legal, a retenção, a remoção e o
  armazenamento no Brasil.

---

# 7. Planejamento do Projeto

Os marcos abaixo foram cumpridos nas datas indicadas, todas dentro do prazo da disciplina, 30/11/2026 (segunda-feira).

| Marco | Descrição | Data |
|---|---|---|
| M1 | Stack, papéis e três fluxos decididos, com as primeiras ADRs | 08/11/2026 (domingo) |
| M2 | Prova de conceito dos testes com Vitest no NestJS | 16/11/2026 (segunda-feira) |
| M3 | CI com SonarQube Cloud ligado | 23/11/2026 (segunda-feira) |
| M4 | Infraestrutura na AWS e primeiro deploy público | 24/11/2026 (terça-feira) |
| M5 | Três fluxos no ar, com testes, em https://sigepas.duckdns.org | 26/11/2026 (quinta-feira) |
| M6 | C4, Wiki e release v1.0.0 | 27/11/2026 (sexta-feira) |

Ficam como melhoria futura, sem prazo: a remoção interna, o envio por WhatsApp, a lista de tarefas, o relatório das
linhas rejeitadas na importação, a cópia de segurança do banco, o monitor externo de disponibilidade, o painel do
Grafana e o teste de ponta a ponta.

---

# 8. Referências

- CATÓLICA SC. *The Portfolio Playbook*: direção Web Apps, modelo de RFC e normas.
  https://github.com/CatolicaSC-Portfolio/The-Portfolio-Playbook
- BROWN, Simon. *The C4 model for visualising software architecture*. https://c4model.com
- BRASIL. Lei nº 13.709, de 14 de agosto de 2018 (LGPD).
  https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm
- OWASP. *OWASP Top 10*. https://owasp.org/www-project-top-ten/
- Documentação oficial: NestJS (https://docs.nestjs.com), Prisma (https://www.prisma.io/docs), React
  (https://react.dev), Vite (https://vite.dev), Vitest (https://vitest.dev).
- Repositório do projeto: https://github.com/heliocostadev/sigepas

---

# 9. Apêndices

- Decisões de arquitetura (ADRs): https://github.com/heliocostadev/sigepas/tree/main/docs/adr
- C4 completo, com legenda, elementos e relações: https://github.com/heliocostadev/sigepas/tree/main/docs/arquitetura
- Instruções de deploy: https://github.com/heliocostadev/sigepas/blob/main/docs/deploy/README.md
- Especificação do fluxo 1: https://github.com/heliocostadev/sigepas/blob/main/specs/001-importacao-fila/spec.md
- Modelo de ameaça: https://github.com/heliocostadev/sigepas/blob/main/docs/seguranca/modelo-de-ameaca.md
- Arquivo de exemplo, fictício, no formato do OLOSTECH: https://github.com/heliocostadev/sigepas/blob/main/docs/exemplos/olostech-ficticio.csv

---

# 10. Parecer do Comitê de Avaliação

(A ser preenchido pelos três professores avaliadores, conforme o modelo de RFC do Portfolio Playbook.)

| Avaliador | Nome | Nota (0 a 10, passo 0,5) | Situação | Data | Assinatura |
|---|---|---|---|---|---|
| Avaliador 1 | | | | | |
| Avaliador 2 | | | | | |
| Avaliador 3 | | | | | |
| **Média final** | | | | | |

**Correções obrigatórias consolidadas:**

**Data da validação das correções:**

**Professor da disciplina:**
