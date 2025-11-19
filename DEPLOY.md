# 🚀 Guia de Deploy - Landing Page E-book

## 📦 Preparação do Projeto

### 1. Baixar o Projeto

Todo o código fonte está pronto na raiz deste diretório. Você pode:

- Fazer download do projeto completo como ZIP
- Clonar o repositório Git (se estiver usando controle de versão)
- Copiar todos os arquivos para sua máquina local

### 2. Estrutura do Projeto

```
projeto/
├── client/              # Frontend React
│   ├── src/
│   │   ├── components/  # Componentes shadcn/ui
│   │   ├── pages/       # Páginas (home.tsx)
│   │   └── lib/         # Utilitários
│   └── index.html
├── server/              # Backend Express
│   ├── index.ts
│   ├── routes.ts
│   └── vite.ts
├── attached_assets/     # Imagens e assets
├── shared/              # Schemas compartilhados
├── package.json
└── README.md
```

## 🔧 Instalação Local

### Pré-requisitos

- Node.js 20.x ou superior
- npm (vem com Node.js)

### Passos

```bash
# 1. Entre na pasta do projeto
cd nome-do-projeto

# 2. Instale as dependências
npm install

# 3. Execute em desenvolvimento
npm run dev

# 4. Acesse no navegador
# http://localhost:5000
```

## 🌐 Deploy em Produção

### Opção 1: Vercel (Recomendado - Mais Fácil)

**Vercel é ideal para projetos Node.js + React**

1. Crie uma conta gratuita em [vercel.com](https://vercel.com)

2. Instale a CLI do Vercel:
```bash
npm i -g vercel
```

3. Faça login:
```bash
vercel login
```

4. Na pasta do projeto, execute:
```bash
# Build do projeto
npm run build

# Deploy
vercel
```

5. Siga as instruções no terminal
   - Aceite as configurações padrão
   - Seu site estará no ar em segundos!

**URL final:** `seu-projeto.vercel.app`

### Opção 2: Netlify

**Ótimo para sites estáticos com backend serverless**

1. Crie conta em [netlify.com](https://netlify.com)

2. Build do projeto:
```bash
npm run build
```

3. Duas opções de deploy:

   **A) Via CLI:**
   ```bash
   npm i -g netlify-cli
   netlify deploy --prod
   ```

   **B) Via Interface Web:**
   - Arraste a pasta `dist` para o Netlify
   - Pronto!

### Opção 3: Render

**Perfeito para aplicações Node.js completas**

1. Crie conta em [render.com](https://render.com)

2. No dashboard:
   - New → Web Service
   - Conecte seu repositório Git (ou faça upload)
   
3. Configure:
   - **Build Command:** `npm install && npm run build`
   - **Start Command:** `npm start`
   - **Environment:** Node

4. Deploy automático!

### Opção 4: Hospedagem Própria (VPS)

**Para servidor próprio (DigitalOcean, AWS, etc)**

1. Conecte ao servidor via SSH

2. Instale Node.js:
```bash
curl -fsSL https://deb.nodesource.com/setup_20.x | sudo -E bash -
sudo apt-get install -y nodejs
```

3. Clone/copie o projeto para o servidor

4. Instale dependências e build:
```bash
npm install
npm run build
```

5. Instale PM2 (gerenciador de processos):
```bash
sudo npm install -g pm2
```

6. Inicie a aplicação:
```bash
pm2 start npm --name "ebook-landing" -- start
pm2 save
pm2 startup
```

7. Configure Nginx como proxy reverso:
```nginx
server {
    listen 80;
    server_name seudominio.com;

    location / {
        proxy_pass http://localhost:5000;
        proxy_http_version 1.1;
        proxy_set_header Upgrade $http_upgrade;
        proxy_set_header Connection 'upgrade';
        proxy_set_header Host $host;
        proxy_cache_bypass $http_upgrade;
    }
}
```

8. Habilite SSL com Let's Encrypt:
```bash
sudo apt install certbot python3-certbot-nginx
sudo certbot --nginx -d seudominio.com
```

## ⚙️ Variáveis de Ambiente

Crie um arquivo `.env` na raiz do projeto (copie de `.env.example`):

```env
PORT=5000
NODE_ENV=production
```

**Importante:** Nunca commite o arquivo `.env` no Git!

## 📱 Configuração do WhatsApp

O número do WhatsApp já está configurado no código:
- **Número:** +55 31 9281-2824
- **Mensagem:** Pré-preenchida automaticamente

Para alterar:
1. Abra `client/src/pages/home.tsx`
2. Procure por `whatsappNumber`
3. Altere o número (formato: código do país + DDD + número)

```typescript
const whatsappNumber = '5531928128424'; // Sem + e sem espaços
```

## 🎨 Personalização

### Alterar Cores

Edite `client/src/index.css`:

```css
:root {
  --primary: 220 85% 35%;     /* Azul escuro */
  --accent: 35 95% 55%;       /* Laranja vibrante */
  /* ... outros ... */
}
```

### Alterar Textos

Edite `client/src/pages/home.tsx`:
- Título
- Subtítulo
- Benefícios
- Especificações
- Preços

### Trocar Imagem da Capa

1. Coloque sua imagem em `attached_assets/`
2. Atualize o import em `client/src/pages/home.tsx`:

```typescript
import ebookCover from "@assets/sua-imagem.png";
```

## 🔍 Checklist Pré-Deploy

- [ ] Testou localmente com `npm run dev`
- [ ] Build funcionou sem erros (`npm run build`)
- [ ] Número do WhatsApp está correto
- [ ] Imagem da capa está otimizada
- [ ] Textos revisados (sem erros de português)
- [ ] Testou em mobile e desktop
- [ ] Verificou a mensagem do WhatsApp

## 📊 Melhorias Futuras (Opcional)

### 1. Analytics
```bash
# Google Analytics, Facebook Pixel, etc
```

### 2. Domínio Próprio
- Compre em registro.br, GoDaddy, Namecheap
- Configure DNS apontando para seu host

### 3. Email Marketing
- Capturar emails antes do WhatsApp
- Integrar com Mailchimp, SendGrid

### 4. Pagamento Automatizado
- Integrar Mercado Pago, PagSeguro
- Gerar QR Code PIX automaticamente
- Enviar e-book por email após pagamento

## 🆘 Suporte

### Erros Comuns

**Erro: "Cannot find module"**
```bash
rm -rf node_modules
npm install
```

**Erro de porta ocupada**
```bash
# Altere a porta no .env
PORT=3000
```

**Build falhou**
```bash
# Limpe o cache e tente novamente
rm -rf dist
npm run build
```

### Logs

```bash
# Ver logs em produção (PM2)
pm2 logs ebook-landing

# Ver logs (Vercel/Netlify)
# Acesse o dashboard da plataforma
```

## 📞 Contato

Se precisar de ajuda, toda a documentação está no README.md principal.

---

**Boa sorte com seu lançamento! 🚀**
