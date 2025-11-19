# Landing Page - E-book "Como ter mais Foco e Concentração"

Landing page profissional para venda do e-book sobre foco e concentração, com design azul escuro predominante e redirecionamento para WhatsApp para vendas.

**📱 WhatsApp Configurado:** +55 31 9281-2824

## 🚀 Características

- ✨ Design profissional e responsivo
- 🎨 Paleta de cores azul escuro predominante
- 💰 Oferta promocional destacada (R$ 79,90 → R$ 19,90)
- 📱 100% Responsivo (mobile, tablet, desktop)
- ⚡ Performance otimizada
- 🔒 Pronto para integração com gateway de pagamento PIX

## 📋 Pré-requisitos

- Node.js 20.x ou superior
- npm ou yarn

## 🔧 Instalação e Uso

### Instalação Rápida

```bash
# 1. Entre na pasta do projeto (após baixar)
cd nome-do-projeto

# 2. Instale as dependências
npm install

# 3. Execute em desenvolvimento
npm run dev
```

A aplicação estará disponível em `http://localhost:5000`

### Build para Produção

```bash
# Build do projeto
npm run build

# Iniciar servidor de produção
npm start
```

### 📚 Documentação Completa

- **`COMO-BAIXAR.md`** - Guia básico de download e primeiros passos
- **`DEPLOY.md`** - Instruções completas de deploy em diversos serviços
- **`README.md`** (este arquivo) - Documentação técnica geral

## 📁 Estrutura do Projeto

```
├── client/                 # Frontend React
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   │   └── home.tsx   # Landing page principal
│   │   ├── lib/           # Utilitários
│   │   ├── App.tsx        # Componente raiz
│   │   └── index.css      # Estilos globais
│   └── index.html         # HTML base
├── server/                 # Backend Express
│   ├── index.ts           # Servidor principal
│   └── routes.ts          # Rotas da API
├── attached_assets/        # Imagens e assets
└── package.json
```

## 🎨 Design System

- **Cores Primárias**: Azul escuro (220° hue)
- **Cor de Destaque**: Laranja vibrante para CTAs
- **Tipografia**: Inter (títulos e corpo)
- **Componentes**: shadcn/ui com Tailwind CSS

## 🛠️ Tecnologias

- **Frontend**: React 18, TypeScript
- **Roteamento**: Wouter
- **Estilização**: Tailwind CSS
- **Componentes**: shadcn/ui
- **Ícones**: Lucide React
- **Backend**: Express.js, Node.js
- **Build**: Vite

## 📦 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm start` - Inicia o servidor de produção
- `npm run check` - Verifica tipos TypeScript

## 🔮 Próximos Passos

### Integração de Pagamento PIX

Para implementar o pagamento PIX real, você precisará:

1. Escolher um gateway de pagamento:
   - Mercado Pago
   - PagSeguro
   - Asaas
   - Outro de sua preferência

2. Configurar variáveis de ambiente:
   - Criar arquivo `.env` na raiz do projeto
   - Adicionar credenciais da API escolhida

3. Implementar endpoints de pagamento:
   - POST `/api/checkout` - Criar cobrança PIX
   - GET `/api/payment/:id` - Verificar status
   - POST `/api/webhook` - Receber confirmação

4. Sistema de entrega do e-book:
   - Armazenar compras em banco de dados
   - Enviar e-book por email automaticamente
   - Gerar link de download único

### Melhorias Futuras

- [ ] Analytics e tracking de conversão
- [ ] Pixel do Facebook/Google Ads
- [ ] Formulário de captura de email
- [ ] Depoimentos de clientes
- [ ] FAQ (Perguntas Frequentes)
- [ ] Countdown timer para urgência
- [ ] Chat de suporte

## 📄 Licença

Todos os direitos reservados © 2024

## 👨‍💻 Desenvolvimento

Este projeto foi desenvolvido como uma landing page standalone, pronta para ser hospedada em qualquer serviço de sua escolha (Vercel, Netlify, AWS, Google Cloud, etc).
