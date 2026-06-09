import axios from 'axios';

const api = axios.create({
  baseURL: 'https://jsonplaceholder.typicode.com',
  timeout: 10000,
});

const stocksApi = axios.create({
  baseURL: 'https://brapi.dev/api',
  timeout: 10000,
});

export async function loginUser(email, password) {
  const response = await api.get('/users');
  const users = response.data;

  const user = users.find(
    (u) => u.email.toLowerCase() === email.toLowerCase()
  );

  if (!user || password.length < 3) {
    throw new Error('E-mail ou senha incorretos');
  }

  return {
    id: user.id,
    name: user.name,
    email: user.email,
  };
}

export async function registerUser(userData) {
  const response = await api.post('/users', {
    name: userData.nome,
    email: userData.email,
    username: userData.senha,
    phone: userData.celular,
  });

  return {
    id: response.data.id,
    name: userData.nome,
    email: userData.email,
  };
}

export async function getStocks() {
  const response = await stocksApi.get('/quote/PETR4,VALE3,MGLU3,ITUB4,BBDC4');

  if (!response.data?.results?.length) {
    throw new Error('Nenhuma ação encontrada');
  }

  return response.data.results.map((stock) => ({
    symbol: stock.symbol,
    name: stock.shortName || stock.longName || stock.symbol,
    price: stock.regularMarketPrice || 0,
    change: stock.regularMarketChangePercent || 0,
  }));
}

export async function getCarteira() {
  const response = await stocksApi.get('/quote/PETR4,VALE3,ITUB4');

  if (!response.data?.results?.length) {
    throw new Error('Carteira vazia');
  }

  const ativos = response.data.results.map((stock) => ({
    symbol: stock.symbol,
    name: stock.shortName || stock.longName || stock.symbol,
    quantidade: 10,
    valor: (stock.regularMarketPrice || 0) * 10,
  }));

  const total = ativos.reduce((soma, item) => soma + item.valor, 0);

  return { total, ativos };
}

export async function getAccountSummary(userName) {
  return {
    patrimonio: 9821.5,
    contaDigital: 0,
    cartao: 0,
    userName: userName || 'Usuário',
  };
}

export default api;
