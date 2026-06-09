import { View, Text, TextInput, FlatList, ActivityIndicator } from 'react-native';
import { useState, useMemo } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Search, SlidersHorizontal } from 'lucide-react-native';
import StockItem from '../components/StockItem';
import { useStocks } from '../hooks/useStocks';
import { acoesStyles } from '../styles/AcoesStyles';
import { colors } from '../styles/colors';

export default function AcoesScreen() {
  const { stocks, loading, error } = useStocks();
  const [busca, setBusca] = useState('');

  const acoesFiltradas = useMemo(() => {
    if (!busca) return stocks;
    const termo = busca.toLowerCase();
    return stocks.filter(
      (s) =>
        s.symbol.toLowerCase().includes(termo) ||
        s.name.toLowerCase().includes(termo)
    );
  }, [stocks, busca]);

  return (
    <SafeAreaView style={acoesStyles.container}>
      <Text style={acoesStyles.title}>Ações</Text>

      <View style={acoesStyles.searchRow}>
        <View style={acoesStyles.searchBox}>
          <Search color={colors.yellow} size={20} />
          <TextInput
            style={acoesStyles.searchInput}
            placeholder="Buscar ações"
            placeholderTextColor={colors.textSecondary}
            value={busca}
            onChangeText={setBusca}
          />
        </View>
        <SlidersHorizontal color={colors.yellow} size={24} />
      </View>

      {loading && (
        <ActivityIndicator color={colors.yellow} style={{ marginTop: 20 }} />
      )}

      {error ? <Text style={acoesStyles.loadingText}>{error}</Text> : null}

      {!loading && (
        <FlatList
          data={acoesFiltradas}
          keyExtractor={(item) => item.symbol}
          style={acoesStyles.list}
          contentContainerStyle={acoesStyles.listContent}
          renderItem={({ item }) => (
            <StockItem
              symbol={item.symbol}
              name={item.name}
              price={item.price}
              change={item.change}
            />
          )}
          ListEmptyComponent={
            <Text style={acoesStyles.loadingText}>Nenhuma ação encontrada</Text>
          }
          showsVerticalScrollIndicator={false}
        />
      )}
    </SafeAreaView>
  );
}
