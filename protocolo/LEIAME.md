# Protocolo de Entrega da Congregação — versão livre

Igreja do Nome de Jesus · Região Centro-Sul · Secretaria Regional

Formulário web para a transferência pastoral, em duas etapas:

1. **Pré-entrega** (seções 1 a 8): o pastor que sai preenche até 30 dias antes da Despedida.
2. **Conferência** (seção 9): no dia, a diretoria confere com o pastor que recebe, o secretário e o tesoureiro locais.

A seção 10 (Resumo) calcula o semáforo de saúde administrativa, lista as pendências para o novo pastor e gera o PDF.

Base normativa: Regulamento Interno INJ, Art. 14, § 65 (entrega da igreja em dia), § 80 (envios até o dia 5) e § 100 (bens do inventário).

## Onde está publicado

- Endereço: https://carlosjhcinj.github.io/secretaria-inj/protocolo/
- Repositório: CarlosjhcINJ/secretaria-inj, pasta `protocolo/` (GitHub Pages, ramo main). Cada commit no main publica sozinho em 1 ou 2 minutos.

## Base da Secretaria (em uso desde 17/12/2026)

- A base é a planilha "Base — Protocolos de Entrega (CONFIDENCIAL)" no Drive do Bispo Missionário, uma linha por protocolo.
- Ligação: Google Apps Script "Base Protocolos de Entrega INJ" (código em `apps-script/Codigo.gs`), publicado como app da Web. O endereço está em `GAS_URL` no `index.html`.
- Os pastores enviam sem chave. Listar e abrir exige a chave da Secretaria, que fica só no Apps Script (nunca no repositório).
- Cada aparelho guarda só UM protocolo de entrega e UMA abertura (localStorage). A faixa no topo mostra qual está aberto e se tem mudanças não enviadas; "Começar protocolo novo" avisa antes de apagar dados não enviados.
- Gravação automática (28/12/2026): com internet, o protocolo e a abertura vão sozinhos para a Base uns 12 s depois da última mudança, ao abrir a página (se havia algo não enviado) e ao sair da página. Para continuar em outro aparelho: Base da Secretaria → Abrir. Se a Base tem versão mais nova de outro aparelho e este não tem mudanças, a página carrega a da Base; se os dois mudaram, a faixa avisa e a gravação automática para até a pessoa escolher.
- Nada Consta (28/12/2026): opção "Conferido pela autoridade da transferência" (valor `aut`, com `nc.autNome`), que vale como Nada Consta na saúde, no "apta" e na ata.
- Supervisor (28/12/2026): `id.supPres` / `A.supPres` = 'nao' quando o supervisor não foi delegado; aí ele sai das assinaturas da ata (Word e PDF) e da tela.
- Assinaturas (28/12/2026): em cada cartão dá para escrever o nome (grava no campo de origem, ex.: Bispo = cf.diretoria), "Não esteve: tirar da ata" (`sigOff`) e "+ Acrescentar quem assina" (`sigExtra`: nome e cargo). Vale na tela, na ata Word e no PDF, na entrega e na abertura.
- Nº da ata de entrega (28/12/2026): campo `cf.num` na Conferência (seção 9), sai no cabeçalho da ata Word e PDF. A ata não traz mais a anotação "Assinado na tela em ..." (continua só na tela); a data da ata é a da conferência.
- Versão da página: ao publicar mudança, troque `APP_V` no index.html e o conteúdo de `versao.txt` (iguais). Quem estiver com a página antiga em cache vê a faixa "Há uma versão nova".
- Envio (28/12/2026): "Enviar ata assinada ao Secretário" manda PDF protegido + mensagem pronta (conferir, assinar no sistema, enviar à Nacional). "Enviar à Secretaria Nacional (PDF protegido)" manda o PDF final protegido (jsPDF encryption RC4: só leitura e impressão, sem alterar nem copiar texto; senha do dono aleatória) + mensagem, sem link. O Word fica só para uso interno. A proteção é a padrão de PDF: não impede foto ou print da tela.
- Categorias (28/12/2026): Encarregado (enc), Obreiro com cartão de pregador (cartao), Pastor com licença local (licenca), Pastor com licença geral (geral), Pastor com licença de ordenação (ord). Pastor administrador aparece para enc, cartao e licenca. Valores antigos 'pastor'/'obreiro' continuam legíveis como "categoria antiga".
- Links (28/12/2026): "Pedir assinatura por link" em cada cartão gera um token (`sigPed[k]`) e um link `#assinar=` com a ata só para leitura (sem parte pastoral nem assinaturas). Quem abre assina e a página grava na Base um registro `tipo:'assinatura'` (ref, k, tok, sig). Os aparelhos com a chave juntam essa assinatura ao protocolo só se o token bater, e a gravação automática leva o protocolo completo à Base. Na Nova obra, "Mandar link para o responsável preencher" gera `#obra=`: o aparelho do responsável abre só a Nova obra (modo `inj-modo-obra`) com o mesmo pid e grava sozinho na Base. O link pode ir com o formulário vazio (o responsável preenche tudo, a gravação começa quando ele escreve o nome da obra); nesse caso o formulário do Bispo volta em branco com outro pid, para não misturar. Não precisou mudar o Apps Script.
- Ao baixar a ata (PDF ou Word) de um protocolo com mudanças não enviadas, a página envia sozinha à Base.
- Na Base, "Ata (PDF)" baixa a ata de qualquer protocolo com os dados da última vez que foi enviado, sem trocar o protocolo aberto no aparelho. "Abrir" avisa se o protocolo do aparelho tem mudanças não enviadas.
- Se a equipe criar a API própria do servidor, preencha `API_URL` e deixe `GAS_URL` vazio.

## Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | O sistema inteiro: HTML, CSS e JavaScript num só arquivo. A logo da INJ está embutida. |
| `vendor/jspdf.umd.min.js` | Gerador de PDF (jsPDF 2.5.1). |
| `vendor/jspdf.plugin.autotable.min.js` | Tabelas do PDF (jspdf-autotable 3.8.2). |
| `logo-inj.png` | Logo da INJ, caso queiram trocar ou reutilizar. |

Não há build nem dependências para instalar. É só abrir o `index.html` no navegador ou colocar a pasta em qualquer servidor web (Apache, Nginx, GitHub Pages, hospedagem comum).

## Onde ficam os dados

**Rascunho do pastor:** salvo automaticamente no navegador (`localStorage`, chave `inj-protocolo`).

**Base da Secretaria:** no começo do `<script>`, procure `const API_URL=''`.

- **Vazio (padrão):** a base fica no próprio navegador (chave `inj-base-protocolos`). Serve só para testar, porque cada computador vê apenas o que salvou.
- **Com endereço:** o sistema usa a API da equipe. Exemplo: `const API_URL='https://secretaria.inj.org.br/api';`

### O que a API precisa ter

```
GET  {API_URL}/protocolos          -> 200, JSON: lista de protocolos [ {...}, {...} ]
PUT  {API_URL}/protocolos/{pid}    -> grava ou substitui o protocolo (corpo JSON)
```

- `pid` é o identificador único de cada protocolo, gerado pelo formulário.
- Guardem o JSON inteiro como veio (uma coluna JSON ou um documento no MongoDB/Firestore já resolve).
- Campos úteis para listar e filtrar: `pid`, `id.cong` (congregação), `id.sai`, `id.entra`, `id.posse`, `etapa` (`pre` ou `conf`), `saude` (0 a 100), `salvo` (data ISO).
- Se a página e a API estiverem em domínios diferentes, liberem CORS para GET e PUT.
- **Segurança:** a seção 7 (Situação pastoral) é confidencial. A API deve exigir login, e só a diretoria e o secretário regional devem poder ler a lista.

## Pastor administrador (desde 19/12/2026)

- Na Identificação, "Quem entrega é" e "Quem assume é" (Pastor, Cartão de pregador, Licença local). Se um dos dois tem cartão de pregador ou licença local, aparecem os campos do pastor administrador (nome e WhatsApp).
- O botão "Enviar ao pastor administrador" (na Identificação e no Resumo) abre o WhatsApp com um resumo (saúde, se está apta, pendências urgentes) e um link de leitura.
- O link leva o protocolo comprimido depois de `#ver=`. Essa parte do endereço não vai ao servidor. A seção 7 (Situação pastoral) é retirada antes. A página abre em modo somente leitura, não altera o rascunho de quem abre e permite baixar o PDF.
- O link mostra a situação do momento em que foi enviado. Para o administrador ver a versão nova, o pastor toca de novo no botão.

## Ata de entrega preenchida (desde 19/12/2026)

- No Resumo, "Gerar ata de entrega (Word)" baixa a Ata de Entrega em forma de minuta (resumo de 2 a 3 páginas, texto corrido como a Ata de Embu das Artes de 19/12/2026): abertura, fundamento, situação entregue, valores e chaves, pendências agrupadas, decisão, declaração e cinco assinaturas em duas colunas (Bispo Missionário, Secretário da Região, Supervisor do Distrito, pastor que entrega e pastor que recebe). Texto justificado, com parágrafos separados (12 pt depois, entrelinha 1,15). O nome do supervisor vem do campo "Supervisor do distrito" da seção 1. Leva a logo da INJ e sai preenchida com os dados do protocolo e da Conferência (seção 9).
- O que o protocolo não tem fica em branco para preencher à mão: número da ata, quem lavra, prazo das pendências e RG/RNE.
- Campos novos para a ata: "Data da reunião da Diretoria" (seção 1) e "Chaves entregues" (seção 9).
- O arquivo .docx é montado no próprio navegador (função `makeAta()`), sem biblioteca externa. Abre no Word e no Pages.

## Abertura de nova obra (desde 24/12/2026)

- Botão "Nova obra" no topo (ou o endereço com `#nova-obra` no fim). Formulário de uma página: a nova obra, local de culto, quem envia e quem conduz (pastor, cartão de pregador, licença local ou obreiro, com pastor administrador quando não é pastor), autorização (Diretoria Regional ou Conselho Missionário, ata e data), funcionamento, cerimônia, presentes e acordos.
- "Gerar ata de abertura (Word)" monta a Ata de Abertura no mesmo padrão da ata de entrega (minuta justificada, Times 20, logo da INJ), com base no Regulamento Interno, Art. XVI, letras A, B e C. O que não foi preenchido sai em linha para completar à mão.
- Rascunho salvo no navegador (chave `inj-abertura`). "Enviar à Secretaria" grava na mesma Base (Apps Script sem mudança), com `tipo: 'abertura'` e `etapa: 'abertura'`. Na Base aparece como "Nova obra · responsável", e "Abrir" leva ao formulário de abertura. O código de envio (INJPROT1) também serve para aberturas.

## Assinaturas na tela (desde 24/12/2026)

- Na ata de entrega (seção 10) e na de abertura, cada signatário toca em "Assinar na tela" e assina com o dedo. A assinatura vira uma imagem PNG (fundo transparente) guardada no protocolo (`sig`), vai para a Base com o envio e entra no Word acima da linha, com "Assinado na tela em data e hora".
- A assinatura fica presa ao nome: se o nome for corrigido depois, ela não entra na ata e a pessoa assina de novo.
- Novo campo "Secretário(a) da Região" (entrega) para a assinatura dele.
- "Subir foto": quem assinou no papel manda a foto só da assinatura; o fundo é retirado e a tinta vira PNG transparente, como a assinatura na tela.
- "Gerar ata em PDF" faz a mesma ata em PDF (jsPDF, Times 20, justificado, logo em cada página, assinaturas em duas colunas). O texto vem da mesma montagem da ata em Word (gravador `REC` em `wp()`/`sigTable()`).
- "Enviar ata assinada ao Secretário" gera o PDF, abre o menu de compartilhar do celular (WhatsApp, e-mail) e grava o protocolo na Base. No computador, baixa o PDF para anexar e grava na Base.
- O link do pastor administrador não leva as assinaturas.

## Ata e protocolo num só documento (desde 24/12/2026)

- "Baixar ata e protocolo (PDF)" e "Enviar ata assinada ao Secretário" geram o mesmo PDF: o protocolo vira a ata. Abre com número da ata e um parágrafo de abertura (data, presidente, decisão da Diretoria, RI Art. 14, § 65), segue com os dados conferidos e fecha com decisão, declaração de quem entrega e de quem recebe, local e data e as 5 assinaturas (com as feitas na tela ou por foto).
- Saiu o que era só burocracia: colunas vazias das tabelas, contas "não se aplica", anexos não entregues (já aparecem nas pendências) e a seção Conferência quando ninguém a preencheu. As assinaturas de secretário local, tesoureiro local e Conselho Missionário saíram; ficam as mesmas 5 da ata.
- A minuta em Word continua, como opção para editar. Os dados da Base não mudaram.

## Código de envio (WhatsApp)

O botão "Copiar código de envio" gera um texto `INJPROT1:` + o JSON do protocolo em Base64 (UTF-8). Em "Base da Secretaria → Importar", o secretário cola esse texto e o protocolo abre no formulário. Isso funciona mesmo sem servidor.

## Como editar

Tudo fica no fim do `index.html`, dentro de `<script>`:

- `ESTAT`, `LIVROS`, `OFERTAS`, `CONTAS`, `CONTAB`, `DEPS`, `QUICK`: listas de campos. Para acrescentar uma oferta, um livro ou um item rápido do inventário, basta editar a lista.
- `scores()`: regras do semáforo por área (pesos em pontos, total de 100 por área).
- `autoPend()`: regras das pendências automáticas.
- `makePdf()`: montagem do PDF.
- Cores: no topo do `<style>` (`--blue`, `--gold`).

Verde: 80% ou mais. Amarelo: 50% a 79%. Vermelho: menos de 50%.

## Próximo passo sugerido

Integrar como módulo "Transferência" dentro da Secretaria INJ, usando a mesma API e o mesmo login dos secretários.
- Pré-entrega por link (28/12/2026): "Mandar link para o pastor que sai preencher" (seção 1) gera `#entrega=` com o protocolo sem parte pastoral, sem Conferência e sem assinaturas, e um token (`preLink.tok`). O aparelho do pastor que sai abre em modo `inj-modo-pre` (só as seções 1 a 6 e 8, sem Base, sem as opções da autoridade) e grava num registro à parte, `pid:'pe'+pid`, `tipo:'preentrega'`, `ref`, `tok`. Os aparelhos com a chave juntam esse registro ao protocolo só se o token bater (seções id, sec, lid, imo, casa, docl, fin, inv, pend e nc, mantendo o que é da autoridade), sem tocar na parte pastoral, na conferência nem nas assinaturas. Se o protocolo ainda não existe na Base, o registro aparece na lista e "Abrir" o transforma no protocolo.
- Saída dos modos de link (28/12/2026): no modo da nova obra ou da pré-entrega, o aparelho que tem a chave da Secretaria vê "Voltar ao painel" (limpa `inj-modo-obra`/`inj-modo-pre` e recarrega, sem apagar os dados). O endereço `protocolo/?painel` faz o mesmo.
