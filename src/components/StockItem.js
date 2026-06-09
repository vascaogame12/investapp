import { View, Text, Image, StyleSheet } from 'react-native';
import { colors } from '../styles/colors';
import { getStockLogo } from '../utils/stockLogos';

export default function StockItem({ symbol, name, price = 0, change = 0 }) {
  const isPositive = change >= 0;
  const changeColor = isPositive ? colors.green : colors.red;
  const logo = getStockLogo(symbol);

  return (
    <View style={styles.card}>
      {logo ? (
        <Image source={logo} style={styles.logo} />
      ) : (
        <View style={styles.logoPlaceholder} />
      )}

      <View style={styles.left}>
        <Text style={styles.symbol}>{symbol}</Text>
        <Text style={styles.name}>{name}</Text>
      </View>

      <View style={styles.right}>
        <Text style={styles.price}>
          {price.toLocaleString('pt-BR', { minimumFractionDigits: 2 })}
        </Text>
        <Text style={[styles.change, { color: changeColor }]}>
          {isPositive ? '+' : ''}{change.toFixed(2)}%
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  logo: {
    width: 40,
    height: 40,
    borderRadius: 8,
    marginRight: 12,
  },
  logoPlaceholder: {
    width: 40,
    height: 40,
    borderRadius: 8,
    backgroundColor: colors.input,
    marginRight: 12,
  },
  left: {
    flex: 1,
  },
  symbol: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  name: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  right: {
    alignItems: 'flex-end',
    marginLeft: 10,
  },
  price: {
    color: colors.yellow,
    fontSize: 14,
    fontWeight: 'bold',
  },
  change: {
    fontSize: 12,
    marginTop: 2,
  },
});
