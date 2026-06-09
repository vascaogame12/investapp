import { StyleSheet } from 'react-native';
import { colors } from './colors';

export const commonStyles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.background,
    padding: 20,
  },
  title: {
    color: colors.text,
    fontSize: 28,
    fontWeight: 'bold',
    marginBottom: 8,
  },
  subtitle: {
    color: colors.textSecondary,
    fontSize: 14,
    marginBottom: 30,
  },
  linkText: {
    color: colors.textSecondary,
    textAlign: 'center',
    marginTop: 20,
  },
  linkHighlight: {
    color: colors.yellow,
    fontWeight: 'bold',
  },
  errorText: {
    color: colors.red,
    marginBottom: 10,
    textAlign: 'center',
  },
  logo: {
    width: 150,
    height: 150,
  },
  logoCenter: {
    alignSelf: 'center',
    marginBottom: 24,
  },
});
