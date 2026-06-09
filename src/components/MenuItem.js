import { View, Text, TouchableOpacity } from 'react-native';
import { ChevronRight } from 'lucide-react-native';
import { colors } from '../styles/colors';
import { perfilStyles } from '../styles/PerfilStyles';

export default function MenuItem({ title, value, icon: Icon, onPress }) {
  return (
    <TouchableOpacity style={perfilStyles.menuItem} onPress={onPress} activeOpacity={0.7}>
      <View style={perfilStyles.menuLeft}>
        {Icon ? <Icon color={colors.yellow} size={20} /> : null}
        <Text style={perfilStyles.menuText}>{title}</Text>
      </View>
      <View style={perfilStyles.menuRight}>
        {value ? <Text style={perfilStyles.menuValue}>{value}</Text> : null}
        <ChevronRight color={colors.yellow} size={20} />
      </View>
    </TouchableOpacity>
  );
}
