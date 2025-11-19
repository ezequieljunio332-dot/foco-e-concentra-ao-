# 📥 Como Baixar e Usar Este Projeto

## Método 1: Download Direto (Mais Simples)

Se você está visualizando este projeto em um ambiente online:

1. **Faça o download completo:**
   - Procure por um botão "Download" ou "Export"
   - Baixe como arquivo ZIP
   - Extraia o ZIP na sua máquina

2. **Abra o terminal na pasta do projeto**

3. **Instale e execute:**
   ```bash
   npm install
   npm run dev
   ```

4. **Acesse:** http://localhost:5000

## Método 2: Via Git (Se tiver repositório)

```bash
# Clone o repositório
git clone <url-do-repositorio>

# Entre na pasta
cd nome-do-projeto

# Instale dependências
npm install

# Execute
npm run dev
```

## ✅ Checklist de Arquivos Importantes

Certifique-se de que baixou todos estes arquivos/pastas:

```
✅ package.json          (dependências do projeto)
✅ package-lock.json     (versões exatas das dependências)
✅ client/               (todo o código frontend)
✅ server/               (todo o código backend)
✅ shared/               (schemas compartilhados)
✅ attached_assets/      (imagens, incluindo capa do e-book)
✅ vite.config.ts        (configuração do Vite)
✅ tailwind.config.ts    (configuração do Tailwind)
✅ tsconfig.json         (configuração TypeScript)
✅ README.md             (documentação principal)
✅ DEPLOY.md             (guia completo de deploy)
✅ .env.example          (exemplo de variáveis de ambiente)
```

## 🚀 Próximos Passos

Após baixar:

1. **Teste localmente primeiro:**
   ```bash
   npm run dev
   ```
   - Abra http://localhost:5000
   - Clique em "PAGUE COM O PIX"
   - Verifique se abre o WhatsApp corretamente

2. **Faça o build para produção:**
   ```bash
   npm run build
   ```

3. **Escolha onde hospedar:**
   - Leia o arquivo `DEPLOY.md` para instruções detalhadas
   - Recomendo: **Vercel** (mais fácil e gratuito)

## 📱 Configuração do WhatsApp

O WhatsApp já está configurado com o número:
**+55 31 9281-2824**

Quando alguém clica em "PAGUE COM O PIX", abre automaticamente o WhatsApp com a mensagem:
> "Olá! Tenho interesse no e-book "Como ter mais Foco e Concentração" por R$ 19,90. Gostaria de fazer a compra via PIX."

### Para alterar o número:

1. Abra: `client/src/pages/home.tsx`
2. Encontre a linha:
   ```typescript
   const whatsappNumber = '5531928128424';
   ```
3. Substitua pelo seu número (sem espaços, com código do país + DDD)

### Para alterar a mensagem:

Na mesma função, encontre:
```typescript
const message = encodeURIComponent('Olá! Tenho interesse...');
```

E personalize como quiser.

## 🎨 Personalizações Rápidas

### Mudar cores:
- Arquivo: `client/src/index.css`
- Procure por `--primary` e `--accent`

### Mudar preços:
- Arquivo: `client/src/pages/home.tsx`
- Procure por "R$ 79,90" e "R$ 19,90"

### Mudar textos:
- Tudo está em: `client/src/pages/home.tsx`
- Muito fácil de encontrar e editar

### Trocar imagem da capa:
1. Coloque sua imagem em `attached_assets/`
2. Em `client/src/pages/home.tsx`, altere:
   ```typescript
   import ebookCover from "@assets/sua-imagem.png";
   ```

## ❓ Problemas Comuns

**"npm: command not found"**
- Você precisa instalar o Node.js primeiro
- Baixe em: https://nodejs.org

**"Port 5000 já está em uso"**
- Feche outros programas usando porta 5000
- Ou mude a porta no arquivo `.env`

**Dependências não instalam**
```bash
# Tente limpar e reinstalar
rm -rf node_modules package-lock.json
npm install
```

## 📞 Suporte

- **Documentação Técnica:** `README.md`
- **Guia de Deploy:** `DEPLOY.md`
- **Este arquivo:** Instruções básicas de download

---

**Tudo pronto! Boa sorte com suas vendas! 🎉**
