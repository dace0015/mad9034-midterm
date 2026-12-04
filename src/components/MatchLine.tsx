import { StyleSheet, View } from 'react-native';

import { colors, space } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { matchFor, pet, Sitter } from '@/data/mock';
import { AppText } from './AppText';
import { Icon } from './Icon';

/**
 * One-line summary of how a sitter fits Milo's needs, e.g. "Fits all 3 of Milo's needs"
 * or "Fits 1 of 3 of Milo's needs · 2 dogs live here". Uses the traits from Milo's profile.
 */
export function MatchLine({ sitter }: { sitter: Sitter }) {
  const { petCare } = useApp();
  const m = matchFor(sitter, petCare);
  if (m.total === 0) return null;
  const color = m.all ? colors.sage : colors.warning;
  const text = m.all
    ? m.total === 1
      ? `Fits ${pet.name}'s need`
      : `Fits all ${m.total} of ${pet.name}'s needs`
    : `Fits ${m.met} of ${m.total} of ${pet.name}'s needs · ${m.gaps[0].note}`;
  return (
    <View style={styles.row}>
      <Icon name={m.all ? 'checkmark-circle' : 'alert-circle-outline'} size={16} color={color} />
      <AppText variant="label" style={{ color, flex: 1 }} numberOfLines={2}>
        {text}
      </AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', alignItems: 'center', gap: space.xxs + 2 },
});
