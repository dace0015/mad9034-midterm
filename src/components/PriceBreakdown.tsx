import { StyleSheet, View } from 'react-native';

import { colors, space } from '@/constants/theme';
import { CareTypeId, priceFor, Sitter } from '@/data/mock';
import { Dates } from '@/data/trip';
import { AppText } from './AppText';

export function PriceBreakdown({ sitter, care, dates }: { sitter: Sitter; care: CareTypeId; dates: Dates }) {
  const p = priceFor(sitter, care, dates);
  return (
    <View style={{ gap: space.sm }}>
      <Row label={`$${p.rate} × ${p.length}`} value={`$${p.subtotal}`} />
      <Row label="Service fee" value={`$${p.fee}`} />
      <Row label="Meet-and-greet" value="Free" />
      <View style={styles.divider} />
      <Row label="Total (CAD)" value={`$${p.total}`} strong />
    </View>
  );
}

function Row({ label, value, strong }: { label: string; value: string; strong?: boolean }) {
  return (
    <View style={styles.row}>
      <AppText variant={strong ? 'h5' : 'bodySmall'} color={strong ? 'text' : 'textSecondary'}>
        {label}
      </AppText>
      <AppText variant={strong ? 'h4' : 'bodySmall'}>{value}</AppText>
    </View>
  );
}

const styles = StyleSheet.create({
  row: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  divider: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border },
});
