import { View, Text, Image, FlatList, ActivityIndicator } from 'react-native';
import { useState, useEffect } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { getCarteira } from '../api/api';
import { getStockLogo } from '../utils/stockLogos';
import { formatMoney } from '../utils/formatMoney';
import { carteiraStyles } from '../styles/CarteiraStyles';
import { colors } from '../styles/colors';

const carteiraPadrao = {
  total: 9821.5,
  ativos: [
    { symbol: 'PETR4', name: 'Petrobras', quantidade: 50, valor: 1850.0 },
    { symbol: 'VALE3', name: 'Vale', quantidade: 30, valor: 1420.5 },
    { symbol: 'ITUB4', name: 'Itaú', quantidade: 100, valor: 2551.0 },
  ],
};

export default function CarteiraScreen() {
  const [carteira, setCarteira] = useState(carteiraPadrao);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    loadCarteira();
  }, []);

  async function loadCarteira() {
    setLoading(true);
    try {
      const dados = await getCarteira();
      setCarteira(dados);
    } catch (err) {
      setCarteira(carteiraPadrao);
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={[carteiraStyles.container, carteiraStyles.centered]}>
        <ActivityIndicator color={colors.yellow} size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={carteiraStyles.container}>
      <Text style={carteiraStyles.title}>Carteira</Text>

      <View style={carteiraStyles.totalCard}>
        <Text style={carteiraStyles.totalLabel}>Valor total investido</Text>
        <Text style={carteiraStyles.totalValue}>{formatMoney(carteira.total)}</Text>
      </View>

      <Text style={carteiraStyles.sectionTitle}>Meus ativos</Text>

      <FlatList
        data={carteira.ativos}
        keyExtractor={(item) => item.symbol}
        style={carteiraStyles.list}
        contentContainerStyle={carteiraStyles.listContent}
        renderItem={({ item }) => {
          const logo = getStockLogo(item.symbol);

          return (
            <View style={carteiraStyles.itemCard}>
              <View style={carteiraStyles.itemLeft}>
                {logo ? (
                  <Image source={logo} style={carteiraStyles.logo} />
                ) : (
                  <View style={carteiraStyles.logoPlaceholder} />
                )}
                <View style={carteiraStyles.itemInfo}>
                  <Text style={carteiraStyles.itemSymbol}>{item.symbol}</Text>
                  <Text style={carteiraStyles.itemName}>{item.name}</Text>
                  <Text style={carteiraStyles.itemName}>{item.quantidade} ações</Text>
                </View>
              </View>
              <Text style={carteiraStyles.itemValue}>{formatMoney(item.valor)}</Text>
            </View>
          );
        }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
