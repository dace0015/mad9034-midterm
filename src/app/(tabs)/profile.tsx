import { View } from 'react-native';

import { AppText } from '@/components/AppText';
import { colors } from '@/constants/theme';

export default function Profile() {
  return (
    <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: colors.ivory }}>
      <AppText variant="h3">Profile</AppText>
    </View>
  );
}
