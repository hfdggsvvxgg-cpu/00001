# imbomb

## Tela de abertura no navegador

Ao abrir o site em um navegador, a página exibe uma imagem em tela cheia. Coloque a imagem na pasta do projeto com o nome `web-screen.jpg`. Ela preencherá a tela e poderá ser cortada nas bordas para se adaptar à proporção do dispositivo.

Quando instalado e aberto como PWA, o aplicativo do discador continua sendo exibido.

## Imagens do teclado

Os botões do teclado numérico e de chamada usam imagens PNG em `assets/keypad/`. No tema claro, o aplicativo usa as versões extraídas em `assets/keypad/light/`; no tema escuro, mantém os arquivos originais da pasta principal. Todos esses arquivos são pré-carregados pelo service worker para continuarem disponíveis offline.

## Tela de chamadas

A tela de chamadas mantém no armazenamento local os números discados pelo teclado. Ao abrir o app em um novo dia, são adicionadas de uma a três chamadas perdidas fictícias de números desconhecidos ou possíveis spams; elas são identificadas como simuladas e não representam chamadas recebidas de verdade. Os registros são locais a cada dispositivo e não são sincronizados. Os ícones extraídos da referência ficam em `assets/calls/` e também são armazenados pelo service worker.

Uma instalação nova começa com o histórico vazio. As chamadas perdidas simuladas começam somente a partir do dia seguinte à primeira abertura; não há entradas de exemplo pré-carregadas. Os ícones da tela de chamadas têm versões próprias para o tema claro em `assets/calls/light/`, extraídas da referência mais recente com o fundo externo transparente; o tema escuro continua usando os ícones anteriores. A barra inferior usa uma superfície Liquid Glass em CSS, com desfoque forte e brilho sutil nas bordas.

## Validação do serial no PWA

Na primeira abertura do PWA em cada dispositivo, o usuário precisa inserir um serial listado em `seriais.txt`, com um serial por linha. Linhas vazias e linhas iniciadas por `#` são ignoradas; a comparação não diferencia maiúsculas de minúsculas. Após validar o serial online, o aplicativo salva localmente a assinatura do navegador para comparar nas próximas aberturas; o serial original não é salvo.

O PWA precisa de conexão somente durante a ativação. Nas aberturas seguintes, compara localmente a assinatura atual com a salva na ativação; assim, o serial pode ser removido de `seriais.txt` depois de usado sem bloquear esse dispositivo. Instalações autorizadas pelo método anterior, sem assinatura salva, precisam informar o serial novamente para vincular o dispositivo.

A assinatura considera características expostas pelo navegador, como dimensões de tela, proporção de pixels, plataforma, idioma e renderer WebGL; o fuso horário não é usado. Ela é uma impressão digital de melhor esforço, não um identificador garantido do hardware: pode mudar após alterações do navegador ou sistema e não impede adulterações feitas por alguém com controle do cliente. Como o projeto é estático, não há registro privado no servidor e o arquivo de seriais continua acessível publicamente; o app não grava nem modifica arquivos no servidor.