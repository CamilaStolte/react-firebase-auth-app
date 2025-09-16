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
