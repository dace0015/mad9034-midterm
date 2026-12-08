import { Ionicons } from '@expo/vector-icons';
import { SFSymbol, SymbolView, SymbolWeight } from 'expo-symbols';
import type { ComponentProps } from 'react';
import { Platform, StyleProp, ViewStyle } from 'react-native';

/**
 * App icons. On iPhone they are Apple's SF Symbols (Human Interface Guidelines), drawn natively.
 * SF Symbols are licensed for Apple platforms only, so Android falls back to the matching Ionicon.
 *
 * Names are the Ionicons names (so Android has a match); each maps to an SF Symbol here.
 * Rule: outline style everywhere; the filled variant (".fill") only for the active tab and a few status marks.
 */
const sfSymbols = {
  add: 'plus',
  'albums-outline': 'photo.on.rectangle',
  'alert-circle': 'exclamationmark.circle.fill',
  'alert-circle-outline': 'exclamationmark.circle',
  'arrow-forward': 'arrow.right',
  'bandage-outline': 'bandage',
  'arrow-up': 'arrow.up',
  'bed-outline': 'bed.double',
  'business-outline': 'building.2',
  calendar: 'calendar',
  'calendar-outline': 'calendar',
  'camera-outline': 'camera',
  'card-outline': 'creditcard',
  'chatbubble-ellipses': 'ellipsis.bubble.fill',
  'chatbubble-ellipses-outline': 'ellipsis.bubble',
  'chatbubbles-outline': 'bubble.left.and.bubble.right',
  checkmark: 'checkmark',
  'checkmark-circle': 'checkmark.circle.fill',
  'checkmark-circle-outline': 'checkmark.circle',
  'checkmark-done-outline': 'checkmark.seal',
  'chevron-back': 'chevron.left',
  'chevron-down': 'chevron.down',
  'chevron-forward': 'chevron.right',
  'chevron-up': 'chevron.up',
  close: 'xmark',
  'close-circle': 'xmark.circle.fill',
  'color-palette-outline': 'paintpalette',
  'create-outline': 'pencil',
  'document-text-outline': 'doc.text',
  'hand-left-outline': 'hand.point.up.left',
  'happy-outline': 'face.smiling',
  heart: 'heart.fill',
  'heart-circle': 'heart.circle.fill',
  'heart-outline': 'heart',
  'help-circle-outline': 'questionmark.circle',
  home: 'house.fill',
  'home-outline': 'house',
  'information-circle-outline': 'info.circle',
  'key-outline': 'key',
  'leaf-outline': 'leaf',
  'medkit-outline': 'cross.case',
  'location-outline': 'mappin.and.ellipse',
  'lock-closed-outline': 'lock',
  'moon-outline': 'moon',
  'notifications-outline': 'bell',
  'paper-plane-outline': 'paperplane',
  paw: 'pawprint.fill',
  'paw-outline': 'pawprint',
  'people-outline': 'person.2',
  'person-circle': 'person.crop.circle.fill',
  'person-circle-outline': 'person.crop.circle',
  'radio-button-off': 'circle',
  'radio-button-on': 'largecircle.fill.circle',
  'refresh-outline': 'arrow.clockwise',
  'restaurant-outline': 'fork.knife',
  search: 'magnifyingglass',
  'search-outline': 'magnifyingglass',
  'shield-checkmark-outline': 'checkmark.shield',
  star: 'star.fill',
  'star-outline': 'star',
  'sunny-outline': 'sun.max',
  'swap-vertical-outline': 'arrow.up.arrow.down',
  'thumbs-down-outline': 'hand.thumbsdown',
  'thumbs-up-outline': 'hand.thumbsup',
  'time-outline': 'clock',
  'volume-low-outline': 'speaker.wave.1',
  'walk-outline': 'figure.walk',
} satisfies Record<string, SFSymbol>;

export type IconName = keyof typeof sfSymbols & ComponentProps<typeof Ionicons>['name'];

type Props = {
  name: IconName;
  size?: number;
  color: string;
  /** iOS only. Match the weight of nearby text; bold for small marks on solid fills. */
  weight?: SymbolWeight;
  style?: StyleProp<ViewStyle>;
};

export function Icon({ name, size = 24, color, weight = 'regular', style }: Props) {
  const fallback = <Ionicons name={name} size={size} color={color} style={style as never} />;
  if (Platform.OS !== 'ios') return fallback;
  return <SymbolView name={sfSymbols[name]} size={size} tintColor={color} weight={weight} style={style} fallback={fallback} />;
}

/** All mapped names (used by the style guide). */
export const iconNames = Object.keys(sfSymbols) as IconName[];
