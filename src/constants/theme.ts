// PawConnect design tokens — the single source of truth for color, type, spacing and shape.
// Screens must use these tokens instead of hard-coded values.
import { Platform, TextStyle, ViewStyle } from 'react-native';

export const colors = {
  brandCoral: '#E8604C',
  primary: '#C94A3A',
  primaryPressed: '#B8432F',
  coralTint: '#FCE9E4',
  coralTintText: '#9E3A2A',
  sage: '#4A6B5D',
  sageTint: '#E7EFEA',
  ivory: '#FBF7F2',
  surface: '#FFFFFF',
  text: '#2B2522',
  textSecondary: '#6B635B',
  textTertiary: '#8A837B',
  border: '#E8E1D9',
  success: '#1A7F45',
  successTint: '#E3F2E9',
  warning: '#A65700',
  warningTint: '#FBEEDD',
  attention: '#855600',
  attentionTint: '#FFECB3',
  error: '#D92D20',
  disabledBg: '#EDE7E0',
  white: '#FFFFFF',
  overlay: 'rgba(43, 37, 34, 0.45)',
} as const;

export type ColorName = keyof typeof colors;

// Usage notes shown on the Style guide screen.
export const colorDocs: { name: ColorName; label: string; usage: string; contrast?: string }[] = [
  { name: 'brandCoral', label: 'Brand coral', usage: 'Logo, splash, icons, large headings', contrast: '3.38:1 on white — large text/graphics only' },
  { name: 'primary', label: 'Primary', usage: 'Buttons, active tab, links: anything you tap', contrast: 'White text 4.64:1' },
  { name: 'primaryPressed', label: 'Primary pressed', usage: 'Pressed state, coral text on ivory', contrast: '5.07:1 on ivory' },
  { name: 'coralTint', label: 'Coral tint', usage: 'Selected chips, new items', contrast: 'Text #9E3A2A 5.79:1' },
  { name: 'sage', label: 'Sage (secondary)', usage: 'Trust and good news. Never a button', contrast: '5.9:1 on white' },
  { name: 'sageTint', label: 'Sage tint', usage: 'Sage badge backgrounds' },
  { name: 'ivory', label: 'Ivory', usage: 'App background' },
  { name: 'surface', label: 'Surface', usage: 'Cards, sheets, inputs' },
  { name: 'text', label: 'Charcoal', usage: 'Primary text', contrast: '14.2:1 on ivory' },
  { name: 'textSecondary', label: 'Text secondary', usage: 'Secondary text', contrast: '5.5:1 on ivory' },
  { name: 'textTertiary', label: 'Text tertiary', usage: 'Placeholders, disabled only' },
  { name: 'border', label: 'Border', usage: 'Hairlines, card borders' },
  { name: 'success', label: 'Success', usage: 'Confirmed states', contrast: '5.0:1 on white' },
  { name: 'warning', label: 'Warning', usage: 'Good to know, extra care', contrast: '4.6:1 on its tint' },
  { name: 'attention', label: 'Attention', usage: 'Text and icons on attention tint', contrast: '5.4:1 on its tint' },
  { name: 'attentionTint', label: 'Attention tint', usage: 'Stay updates only: something was different today' },
  { name: 'error', label: 'Error', usage: 'Errors', contrast: '4.8:1 on white' },
  { name: 'disabledBg', label: 'Disabled', usage: 'Disabled button background' },
];

export const fonts = {
  headingBold: 'PlusJakartaSans_700Bold',
  headingSemi: 'PlusJakartaSans_600SemiBold',
  body: 'Inter_400Regular',
  bodyMedium: 'Inter_500Medium',
  bodySemi: 'Inter_600SemiBold',
} as const;

export const type = {
  h1: { fontFamily: fonts.headingBold, fontSize: 32, lineHeight: 38, letterSpacing: -0.6 },
  h2: { fontFamily: fonts.headingBold, fontSize: 26, lineHeight: 32, letterSpacing: -0.4 },
  h3: { fontFamily: fonts.headingSemi, fontSize: 22, lineHeight: 28, letterSpacing: -0.3 },
  h4: { fontFamily: fonts.headingSemi, fontSize: 18, lineHeight: 24, letterSpacing: -0.2 },
  h5: { fontFamily: fonts.headingSemi, fontSize: 16, lineHeight: 22 },
  h6: { fontFamily: fonts.headingSemi, fontSize: 14, lineHeight: 20 },
  body: { fontFamily: fonts.body, fontSize: 16, lineHeight: 24 },
  bodySmall: { fontFamily: fonts.body, fontSize: 14, lineHeight: 20 },
  label: { fontFamily: fonts.bodyMedium, fontSize: 14, lineHeight: 20 },
  caption: { fontFamily: fonts.body, fontSize: 12, lineHeight: 16 },
  button: { fontFamily: fonts.bodySemi, fontSize: 16, lineHeight: 20 },
  // Display size used only on splash / big numbers
  display: { fontFamily: fonts.headingBold, fontSize: 36, lineHeight: 42, letterSpacing: -0.8 },
} satisfies Record<string, TextStyle>;

export type TypeVariant = keyof typeof type;

export const typeDocs: { variant: TypeVariant; spec: string }[] = [
  { variant: 'h1', spec: 'H1 · Plus Jakarta Sans Bold 32/38' },
  { variant: 'h2', spec: 'H2 · Plus Jakarta Sans Bold 26/32' },
  { variant: 'h3', spec: 'H3 · Plus Jakarta Sans SemiBold 22/28' },
  { variant: 'h4', spec: 'H4 · Plus Jakarta Sans SemiBold 18/24' },
  { variant: 'h5', spec: 'H5 · Plus Jakarta Sans SemiBold 16/22' },
  { variant: 'h6', spec: 'H6 · Plus Jakarta Sans SemiBold 14/20' },
  { variant: 'body', spec: 'Body · Inter Regular 16/24' },
  { variant: 'bodySmall', spec: 'Body small · Inter Regular 14/20' },
  { variant: 'label', spec: 'Label · Inter Medium 14/20' },
  { variant: 'caption', spec: 'Caption · Inter Regular 12/16' },
  { variant: 'button', spec: 'Button · Inter SemiBold 16' },
];

export const space = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
  xxxl: 40,
} as const;

export const screenPadding = space.lg;

export const radius = {
  button: 14,
  card: 16,
  input: 12,
  sheet: 24,
  pill: 999,
  small: 8,
} as const;

export const touchTarget = 44;

export const shadow: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#2B2522',
    shadowOpacity: 0.06,
    shadowRadius: 12,
    shadowOffset: { width: 0, height: 4 },
  },
  default: { elevation: 2 },
}) as ViewStyle;

export const shadowStrong: ViewStyle = Platform.select({
  ios: {
    shadowColor: '#2B2522',
    shadowOpacity: 0.1,
    shadowRadius: 20,
    shadowOffset: { width: 0, height: -2 },
  },
  default: { elevation: 8 },
}) as ViewStyle;

export const pressedScale = 0.98;
