import {
  Text,
  TouchableOpacity,
  Alert,
  KeyboardAvoidingView,
  Platform,
  ScrollView,
} from 'react-native';
import { useState } from 'react';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Mail, Lock } from 'lucide-react-native';
import AppLogo from '../components/AppLogo';
import AppInput from '../components/AppInput';
import AppButton from '../components/AppButton';
import { useAuth } from '../hooks/useAuth';
import { useUser } from '../context/AuthContext';
import { loginStyles } from '../styles/LoginStyles';
import { commonStyles } from '../styles/commonStyles';

export default function LoginScreen({ navigation }) {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const { login, loading, error } = useAuth();
  const { signIn } = useUser();

  async function handleLogin() {
    if (!email || !senha) {
      Alert.alert('Atenção', 'Preencha e-mail e senha');
      return;
    }

    const user = await login(email, senha);
    if (user) {
      signIn(user);
    }
  }

  return (
    <SafeAreaView style={loginStyles.safeArea}>
      <KeyboardAvoidingView
        style={loginStyles.flex}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <ScrollView
          contentContainerStyle={loginStyles.container}
          keyboardShouldPersistTaps="handled"
          showsVerticalScrollIndicator={false}
        >
          <AppLogo style={commonStyles.logoCenter} />

          <Text style={loginStyles.title}>Bem-vindo de volta</Text>
          <Text style={loginStyles.subtitle}>Faça login para acessar sua conta.</Text>

          <AppInput
            label="E-mail"
            placeholder="Digite seu melhor e-mail"
            value={email}
            onChangeText={setEmail}
            icon={Mail}
            keyboardType="email-address"
            autoCapitalize="none"
          />

          <AppInput
            label="Senha"
            placeholder="Digite sua senha"
            value={senha}
            onChangeText={setSenha}
            icon={Lock}
            secureTextEntry
          />

          {error ? <Text style={commonStyles.errorText}>{error}</Text> : null}

          <AppButton title="ENTRAR" onPress={handleLogin} loading={loading} />

          <TouchableOpacity onPress={() => navigation.navigate('Cadastro')}>
            <Text style={commonStyles.linkText}>
              Não tem conta? <Text style={commonStyles.linkHighlight}>Criar conta</Text>
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
