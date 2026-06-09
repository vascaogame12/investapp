import { Image } from 'react-native';
import { commonStyles } from '../styles/commonStyles';

export default function AppLogo({ style }) {
  return (
    <Image
      source={require('../../assets/app-logo.png')}
      style={[commonStyles.logo, style]}
      resizeMode="contain"
    />
  );
}
