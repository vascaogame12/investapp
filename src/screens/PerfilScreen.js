import { View, Text, TouchableOpacity, ScrollView } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import {
  User,
  LogOut,
  UserCircle,
  Lock,
  Bell,
  Globe,
  Moon,
  Calendar,
  Headphones,
} from 'lucide-react-native';
import MenuItem from '../components/MenuItem';
import { useUser } from '../context/AuthContext';
import { perfilStyles } from '../styles/PerfilStyles';
import { colors } from '../styles/colors';

export default function PerfilScreen() {
  const { user, signOut } = useUser();

  return (
    <SafeAreaView style={perfilStyles.safeArea}>
      <ScrollView
        style={perfilStyles.scroll}
        contentContainerStyle={perfilStyles.container}
        showsVerticalScrollIndicator={false}
      >
        <Text style={perfilStyles.titleHeader}>Perfil</Text>

        <View style={perfilStyles.userSection}>
          <View style={perfilStyles.avatar}>
            <User color={colors.yellow} size={30} />
          </View>
          <View>
            <Text style={perfilStyles.userName}>{user?.name || 'Usuário'}</Text>
            <Text style={perfilStyles.userEmail}>{user?.email || 'email@exemplo.com'}</Text>
          </View>
        </View>

        <Text style={perfilStyles.sectionTitle}>Conta</Text>
        <MenuItem title="Gerenciar Perfil" icon={UserCircle} />
        <MenuItem title="Senha e Segurança" icon={Lock} />
        <MenuItem title="Notificações" icon={Bell} />
        <MenuItem title="Idioma" icon={Globe} value="Português" />

        <Text style={perfilStyles.sectionTitle}>Preferências</Text>
        <MenuItem title="Tema" icon={Moon} value="Escuro" />
        <MenuItem title="Agendamentos" icon={Calendar} />
        <MenuItem title="Suporte" icon={Headphones} />

        <TouchableOpacity style={perfilStyles.logoutButton} onPress={signOut}>
          <LogOut color={colors.yellow} size={22} />
          <Text style={perfilStyles.logoutText}>Sair da conta</Text>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}
