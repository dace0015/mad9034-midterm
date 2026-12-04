import { Text, TextProps } from 'react-native';

import { ColorName, colors, type, TypeVariant } from '@/constants/theme';

type Props = TextProps & {
  variant?: TypeVariant;
  color?: ColorName;
  align?: 'left' | 'center' | 'right';
};

/** All text in the app goes through this so type styles stay consistent. */
export function AppText({ variant = 'body', color = 'text', align, style, ...rest }: Props) {
  return (
    <Text
      maxFontSizeMultiplier={1.4}
      style={[type[variant], { color: colors[color] }, align && { textAlign: align }, style]}
      {...rest}
    />
  );
}
