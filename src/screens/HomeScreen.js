import { View, Text, ActivityIndicator } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useState, useEffect } from 'react';
import { Menu, Bell, TrendingUp, Wallet, CreditCard } from 'lucide-react-native';
import Card from '../components/Card';
import { getAccountSummary } from '../api/api';
import { useUser } from '../context/AuthContext';
import { formatMoney } from '../utils/formatMoney';
import { homeStyles } from '../styles/HomeStyles';
import { colors } from '../styles/colors';

const dadosPadrao = {
  patrimonio: 9821.5,
  contaDigital: 0,
  cartao: 0,
};

export default function HomeScreen() {
  const { user } = useUser();
  const [dados, setDados] = useState(dadosPadrao);
  const [loading, setLoading] = useState(true);

  const primeiroNome = user?.name?.split(' ')[0] || 'Usuário';

  useEffect(() => {
    loadDados();
  }, [primeiroNome]);

  async function loadDados() {
    setLoading(true);
    try {
      const resumo = await getAccountSummary(primeiroNome);
      setDados(resumo);
    } catch (err) {
      setDados({ ...dadosPadrao, userName: primeiroNome });
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <SafeAreaView style={[homeStyles.container, homeStyles.centered]}>
        <ActivityIndicator color={colors.yellow} size="large" />
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={homeStyles.container}>
      <View style={homeStyles.topBar}>
        <Menu color={colors.yellow} size={28} />
        <Bell color={colors.yellow} size={28} />
      </View>

      <Text style={homeStyles.greeting}>Olá, {primeiroNome} 👋</Text>
      <Text style={homeStyles.greetingSub}>Resumo da sua conta</Text>

      <Card title="Patrimônio" value={formatMoney(dados.patrimonio)} icon={TrendingUp} />

      <View style={homeStyles.cardRow}>
        <Card
          title="Conta Digital"
          value={formatMoney(dados.contaDigital)}
          icon={Wallet}
          style={homeStyles.cardHalf}
        />
        <Card
          title="Cartão"
          subtitle="Fatura atual"
          value={formatMoney(dados.cartao)}
          icon={CreditCard}
          style={homeStyles.cardHalf}
        />
      </View>
    </SafeAreaView>
  );
}
