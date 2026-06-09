# InvestApp

App financeiro em React Native com telas de Login, Cadastro, Home, Ações, Carteira e Perfil.

## Como rodar

```bash
cd c:\Users\User\Documents\investapp
npm install
npm start
```

Escaneie o QR Code com o **Expo Go** ou pressione `a` (Android) / `i` (iOS).

## Estrutura

```
src/
  api/          → Axios e chamadas à API
  components/   → Componentes reutilizáveis
  context/      → Autenticação
  hooks/        → Hooks customizados
  navigation/   → React Navigation
  screens/      → Telas do app
  styles/       → Estilos separados
  utils/        → Funções auxiliares
```

## Testar login

- **E-mail:** `Sincere@april.biz`
- **Senha:** qualquer senha com 3+ caracteres (ex: `123`)

Ou crie uma conta na tela de Cadastro.

## APIs

- **JSONPlaceholder** — login e cadastro
- **Brapi** — cotações de ações brasileiras
