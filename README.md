# React Firebase Auth App

Aplicação React com autenticação Firebase que possui 3 páginas principais: Cadastro, Login e Principal.

## 🚀 Funcionalidades

- **Página de Cadastro**: 5 campos (e-mail, senha, nome, sobrenome, data de nascimento)
- **Página de Login**: Autenticação com Firebase Authentication
- **Página Principal**: Exibição dos dados do usuário logado
- **Roteamento**: React Router Dom para navegação entre páginas
- **Firebase Integration**: Authentication e Firestore para armazenamento de dados

## 🛠️ Tecnologias Utilizadas

- React 19.1.1
- Vite 7.1.2
- React Router Dom 7.9.1
- Firebase 12.2.1
- CSS3 para estilização

## 📦 Instalação e Execução

```bash
# Instalar dependências
npm install

# Executar em modo desenvolvimento
npm run dev

# Fazer build para produção
npm run build

# Visualizar build local
npm run preview
```

## 🔥 Configuração Firebase

1. Crie um projeto no [Firebase Console](https://console.firebase.google.com/)
2. Ative Authentication (Email/Password)
3. Ative Firestore Database
4. Configure as credenciais no arquivo `src/firebase.js`

## 🌐 Deploy na Vercel

### Opção 1: Deploy via GitHub
1. Faça push do código para um repositório GitHub
2. Acesse [Vercel](https://vercel.com/)
3. Conecte sua conta GitHub
4. Importe o repositório
5. Configure as variáveis de ambiente do Firebase
6. Deploy automático!

### Opção 2: Deploy via CLI
```bash
# Instalar Vercel CLI
npm i -g vercel

# Fazer login
vercel login

# Deploy
vercel

# Deploy para produção
vercel --prod
```

## 📁 Estrutura do Projeto

```
src/
├── pages/
│   ├── Cadastro.jsx
│   ├── Login.jsx
│   └── Principal.jsx
├── routes/
│   └── AppRoutes.jsx
├── firebase.js
├── App.jsx
└── main.jsx
```

## 🔐 Variáveis de Ambiente (Vercel)

Configure as seguintes variáveis no painel da Vercel:

- `VITE_FIREBASE_API_KEY`
- `VITE_FIREBASE_AUTH_DOMAIN`
- `VITE_FIREBASE_PROJECT_ID`
- `VITE_FIREBASE_STORAGE_BUCKET`
- `VITE_FIREBASE_MESSAGING_SENDER_ID`
- `VITE_FIREBASE_APP_ID`

## 📝 Commits Organizados

O projeto foi desenvolvido com commits separados por funcionalidade:
- feat: implementa página de Login com autenticação Firebase
- feat: implementa página de Cadastro com 5 campos e integração Firebase
- feat: implementa página Principal com exibição de dados do usuário
- feat: configura rotas React Router e estrutura base da aplicação
- feat: adiciona configuração Firebase e arquivos base do projeto Vite