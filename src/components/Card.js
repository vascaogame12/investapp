import { View, Text } from 'react-native';
import { StyleSheet } from 'react-native';
import { colors } from '../styles/colors';

export default function Card({ title, value, subtitle, icon: Icon, style }) {
  return (
    <View style={[styles.card, style]}>
      <View style={styles.textArea}>
        <Text style={styles.title}>{title}</Text>
        {subtitle && <Text style={styles.subtitle}>{subtitle}</Text>}
        <Text style={styles.value}>{value}</Text>
      </View>
      {Icon && <Icon color={colors.yellow} size={28} />}
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 16,
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  textArea: {
    flex: 1,
  },
  title: {
    color: colors.text,
    fontSize: 14,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginTop: 2,
  },
  value: {
    color: colors.yellow,
    fontSize: 20,
    fontWeight: 'bold',
    marginTop: 4,
  },
});
