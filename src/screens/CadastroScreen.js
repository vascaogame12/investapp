import {
  View,
  Text,
  TouchableOpacity,
  ScrollView,
  Alert,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ChevronLeft, User, Mail, CreditCard, Globe, Smartphone, Lock } from 'lucide-react-native';
import AppLogo from '../components/AppLogo';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { useAuth } from '../hooks/useAuth';
import { useUser } from '../context/AuthContext';
import { cadastroStyles } from '../styles/CadastroStyles';
import { commonStyles } from '../styles/commonStyles';
import { colors } from '../styles/colors';

export default function CadastroScreen({ navigation }) {
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [cpf, setCpf] = useState('');
  const [pais, setPais] = useState('Brasil');
  const [celular, setCelular] = useState('');
  const [senha, setSenha] = useState('');
  const { register, loading, error } = useAuth();
  const { signIn } = useUser();

  async function handleCadastro() {
    if (!nome || !email || !senha) {
      Alert.alert('Atenção', 'Preencha os campos obrigatórios');
      return;
    }

    const user = await register({ nome, email, cpf, pais, celular, senha });
    if (user) {
      signIn(user);
    }
  }

  return (
    <SafeAreaView style={cadastroStyles.safeArea}>
      <KeyboardAvoidingView
        style={cadastroStyles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={cadastroStyles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <View style={cadastroStyles.headerRow}>
            <TouchableOpacity onPress={() => navigation.goBack()}>
              <ChevronLeft color={colors.text} size={28} />
            </TouchableOpacity>
          </View>

          <AppLogo style={commonStyles.logoCenter} />

          <Text style={cadastroStyles.title}>Abra sua conta</Text>
          <Text style={cadastroStyles.subtitle}>Preencha seus dados para começar.</Text>

          <AppInput placeholder="Nome completo" value={nome} onChangeText={setNome} icon={User} />
          <AppInput
            placeholder="E-mail"
            value={email}
            onChangeText={setEmail}
            icon={Mail}
            keyboardType="email-address"
            autoCapitalize="none"
          />
          <AppInput placeholder="CPF" value={cpf} onChangeText={setCpf} icon={CreditCard} keyboardType="numeric" />
          <AppInput placeholder="País" value={pais} onChangeText={setPais} icon={Globe} />
          <AppInput
            placeholder="Celular"
            value={celular}
            onChangeText={setCelular}
            icon={Smartphone}
            keyboardType="phone-pad"
          />
          <AppInput placeholder="Senha" value={senha} onChangeText={setSenha} icon={Lock} secureTextEntry />

          {error ? <Text style={commonStyles.errorText}>{error}</Text> : null}

          <AppButton title="COMEÇAR" onPress={handleCadastro} loading={loading} />

          <TouchableOpacity onPress={() => navigation.navigate('Login')}>
            <Text style={commonStyles.linkText}>
              Já tem uma conta? <Text style={commonStyles.linkHighlight}>Entrar</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
