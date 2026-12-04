import { Ionicons } from '@expo/vector-icons';
import { Pressable, ScrollView, StyleSheet, View } from 'react-native';

import { colors, radius, space } from '@/constants/theme';
import { AreaId, areas, homeArea } from '@/data/trip';
import { AppText } from './AppText';
import { Sheet } from './Sheet';

type Props = { visible: boolean; value: AreaId; onClose: () => void; onSelect: (a: AreaId) => void };

/** Choose which Ottawa neighbourhood to search from. Erin's home (Glebe) is listed first. */
export function AreaPickerSheet({ visible, value, onClose, onSelect }: Props) {
  return (
    <Sheet visible={visible} onClose={onClose} title="Where should care be?" subtitle="Sitter distances are measured from here.">
      <ScrollView style={{ maxHeight: 420 }} contentContainerStyle={{ gap: space.xs }} accessibilityRole="radiogroup">
        {areas.map((a) => {
          const selected = a.id === value;
          const home = a.id === homeArea;
          return (
            <Pressable
              key={a.id}
              onPress={() => onSelect(a.id)}
              accessibilityRole="radio"
              accessibilityState={{ selected }}
              accessibilityLabel={home ? `${a.name}, your home` : a.name}
              style={[styles.row, selected && styles.rowSelected]}>
              <Ionicons name={home ? 'home-outline' : 'location-outline'} size={20} color={colors.brandCoral} />
              <View style={{ flex: 1 }}>
                <AppText variant="label">{a.name}</AppText>
                {home && (
                  <AppText variant="caption" color="textSecondary">
                    Your home
                  </AppText>
                )}
              </View>
              <Ionicons
                name={selected ? 'radio-button-on' : 'radio-button-off'}
                size={22}
                color={selected ? colors.primary : colors.textTertiary}
              />
            </Pressable>
          );
        })}
      </ScrollView>
    </Sheet>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: space.sm,
    minHeight: 52,
    paddingHorizontal: space.md,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
  },
  rowSelected: { backgroundColor: colors.coralTint, borderColor: colors.primary },
});
