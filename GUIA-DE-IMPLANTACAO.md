# Guia de implantação — Secretaria INJ

O sistema é um **site estático**: um único arquivo `index.html`, sem servidor de aplicação e sem banco de dados nesta fase. Qualquer lugar que sirva arquivos HTML serve para ele. Abaixo, três caminhos, do mais simples ao mais completo.

---

## Caminho A — GitHub Pages (atual, custo zero)

O sistema já está publicado assim:

- Repositório: `github.com/carlosjhcinj/secretaria-inj`
- Link: **https://carlosjhcinj.github.io/secretaria-inj/**

### Como atualizar o sistema
1. Entre em github.com com a conta **carlosjhcinj**.
2. Abra o repositório **secretaria-inj**.
3. Clique em **Add file → Upload files**.
4. Arraste o novo `index.html` (substitui o antigo).
5. Clique em **Commit changes**.
6. Em 1 a 2 minutos o link já mostra a versão nova. Se não aparecer, recarregue a página com **Cmd+Shift+R** (Mac) ou **Ctrl+F5** (Windows).

### Como conferir se o site está ativo
**Settings → Pages**: deve aparecer “Your site is live at …”. A fonte deve ser **Deploy from a branch**, branch **main**, pasta **/(root)**.

### Domínio próprio (opcional)
Se a INJ tiver domínio (por exemplo `secretaria.igrejadonomedejesus.org.br`):
1. No provedor do domínio, crie um registro **CNAME** apontando `secretaria` para `carlosjhcinj.github.io`.
2. No GitHub, em **Settings → Pages → Custom domain**, digite o domínio e salve.
3. Marque **Enforce HTTPS** quando a opção liberar (pode levar algumas horas).

---

## Caminho B — Hospedagem com cPanel ou FTP

Para quem já paga hospedagem de site da igreja.

1. Entre no **cPanel** → **Gerenciador de Arquivos** (ou conecte por FTP com FileZilla).
2. Dentro de `public_html`, crie a pasta `secretaria`.
3. Envie para ela o `index.html` e a pasta `assets`.
4. O endereço fica `https://SEU-DOMINIO/secretaria/`.

Exigência: o site precisa ter **HTTPS** (cadeado). Sem HTTPS alguns navegadores bloqueiam recursos da página.

---

## Caminho C — Servidor próprio (VPS) com Nginx

Para a equipe técnica, quando houver servidor da igreja.

```nginx
server {
    listen 80;
    server_name secretaria.SEU-DOMINIO;
    root /var/www/secretaria-inj;
    index index.html;

    location / {
        try_files $uri $uri/ /index.html;
    }

    # O index.html muda a cada versão: não guardar em cache
    location = /index.html {
        add_header Cache-Control "no-cache";
    }
}
```

Passos:
1. Copie a pasta para `/var/www/secretaria-inj`.
2. Salve a configuração acima em `/etc/nginx/sites-available/secretaria` e ative com um link em `sites-enabled`.
3. `sudo nginx -t && sudo systemctl reload nginx`.
4. HTTPS gratuito: `sudo certbot --nginx -d secretaria.SEU-DOMINIO`.

Com Apache basta copiar os arquivos para a pasta do site; não precisa de configuração extra.

---

## Requisitos técnicos

| Item | Detalhe |
|---|---|
| Arquivos | `index.html` (obrigatório), `assets/logo-inj.jpg` (ícone), `.nojekyll` (só GitHub Pages) |
| Servidor | Qualquer servidor de arquivos estáticos com HTTPS |
| Internet do usuário | Necessária: o sistema carrega a fonte do Google Fonts e a biblioteca de QR Code do cdnjs |
| Navegadores | Chrome, Safari, Edge e Firefox atuais; celular Android e iPhone |
| Banco de dados | Nenhum nesta fase |

---

## Próxima fase: sistema com dados reais

Quando a equipe aprovar o protótipo, a passagem para o uso oficial exige:

1. **Banco de dados** com uma área separada por congregação.
2. **Login** com usuário e senha, e permissão por função: pastor, secretário, líder de célula, supervisor, bispo.
3. **Termo de consentimento LGPD** no cadastro de cada membro (e dos pais, para menores).
4. **Cópia de segurança** automática.
5. **Impressão e PDF** de certificados e carteirinhas.

Essa fase será desenhada em conjunto com o sistema da Tesouraria INJ, para que os dois usem o mesmo acesso.

**Regra até lá: nenhum dado real de membro no protótipo.**
