import { View } from 'react-native';
import Svg, { Circle, Ellipse, Path } from 'react-native-svg';

import { colors, fonts } from '@/constants/theme';
import { AppText } from './AppText';

type Props = {
  variant?: 'full' | 'compact';
  color?: 'coral' | 'ivory';
  size?: number; // height of the pin in px
};

/** "Paw pin" logo. Compact = pin only. Full = pin + PawConnect wordmark. */
export function Logo({ variant = 'full', color = 'coral', size = 40 }: Props) {
  const pinFill = color === 'coral' ? colors.brandCoral : colors.ivory;
  const pawFill = color === 'coral' ? colors.ivory : colors.brandCoral;
  const wordColor = color === 'coral' ? colors.text : colors.ivory;

  const pin = (
    <Svg width={size} height={size} viewBox="0 0 52 52" accessibilityElementsHidden>
      <Path d="M26 47 C26 47 10 31 10 20 A16 16 0 0 1 42 20 C42 31 26 47 26 47 Z" fill={pinFill} />
      <Ellipse cx="26" cy="24" rx="5" ry="4.2" fill={pawFill} />
      <Circle cx="20" cy="18" r="2.2" fill={pawFill} />
      <Circle cx="24" cy="15" r="2.2" fill={pawFill} />
      <Circle cx="28" cy="15" r="2.2" fill={pawFill} />
      <Circle cx="32" cy="18" r="2.2" fill={pawFill} />
    </Svg>
  );

  if (variant === 'compact') {
    return (
      <View accessible accessibilityRole="image" accessibilityLabel="PawConnect">
        {pin}
      </View>
    );
  }

  return (
    <View
      accessible
      accessibilityRole="image"
      accessibilityLabel="PawConnect"
      style={{ flexDirection: 'row', alignItems: 'center', gap: size * 0.08 }}>
      {pin}
      <AppText
        style={{
          fontFamily: fonts.headingBold,
          fontSize: size * 0.62,
          lineHeight: size * 0.8,
          letterSpacing: -size * 0.015,
          color: wordColor,
        }}>
        PawConnect
      </AppText>
    </View>
  );
}
