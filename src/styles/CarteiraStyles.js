import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const carteiraStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  centered: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  title: {
    color: colors.text,
    fontSize: 24,
    fontWeight: 'bold',
    marginBottom: 20,
  },
  totalCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 20,
    marginBottom: 20,
  },
  totalLabel: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 4,
  },
  totalValue: {
    color: colors.yellow,
    fontSize: 28,
    fontWeight: 'bold',
  },
  sectionTitle: {
    color: colors.textSecondary,
    fontSize: 12,
    marginBottom: 10,
    textTransform: 'uppercase',
  },
  list: {
    flex: 1,
  },
  listContent: {
    paddingBottom: 20,
  },
  itemCard: {
    backgroundColor: colors.card,
    borderRadius: 12,
    padding: 15,
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  itemLeft: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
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
  itemInfo: {
    flex: 1,
  },
  itemSymbol: {
    color: colors.text,
    fontSize: 16,
    fontWeight: 'bold',
  },
  itemName: {
    color: colors.textSecondary,
    fontSize: 12,
  },
  itemValue: {
    color: colors.yellow,
    fontSize: 14,
    fontWeight: 'bold',
  },
});
