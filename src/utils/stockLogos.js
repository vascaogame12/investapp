export const stockLogos = {
  PETR4: require('../../assets/logos/petrobras.png'),
  VALE3: require('../../assets/logos/vale.png'),
  MGLU3: require('../../assets/logos/magalu.png'),
  ITUB4: require('../../assets/logos/itau.png'),
  BBDC4: require('../../assets/logos/bradesco.png'),
};

export function getStockLogo(symbol) {
  return stockLogos[symbol] || null;
}
