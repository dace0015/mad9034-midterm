import { Ionicons } from '@expo/vector-icons';
import { router } from 'expo-router';
import { ComponentProps, useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Section } from '@/components/Section';
import { colors, radius, screenPadding, space, type } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { pet, suggestedNeeds, trip } from '@/data/mock';

const careOptions = ['Overnight · sitter hosts', 'Overnight · sitter comes to you', 'Daytime care'];

export default function CareSearch() {
  const { needs, setNeeds } = useApp();
  const [care, setCare] = useState(careOptions[0]);
  const [newNeed, setNewNeed] = useState('');

  const removeNeed = (n: string) => setNeeds(needs.filter((x) => x !== n));
  const addNeed = (n: string) => {
    const v = n.trim();
    if (v && !needs.includes(v)) setNeeds([...needs, v]);
    setNewNeed('');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="Find overnight care" />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Section title="Type of care">
          <View style={styles.wrap}>
            {careOptions.map((c) => (
              <Chip key={c} label={c} selected={care === c} onPress={() => setCare(c)} />
            ))}
          </View>
        </Section>

        <Card padded={false}>
          <Field icon="calendar-outline" label="Dates" value={trip.datesLabel} hint={`${trip.nights} nights`} />
          <View style={styles.hair} />
          <Field icon="location-outline" label="Area" value={trip.area} hint="Within 5 km" />
          <View style={styles.hair} />
          <Field icon="paw-outline" label="Pet" value={`${pet.name} · ${pet.breed}`} />
        </Card>

        <Section
          title={`${pet.name}'s needs`}
          caption="Pre-filled from his profile. Sitters see this before they reply.">
          <View style={styles.wrap}>
            {needs.map((n) => (
              <Chip key={n} label={n} selected removable onPress={() => removeNeed(n)} />
            ))}
          </View>
          <View style={styles.addRow}>
            <TextInput
              value={newNeed}
              onChangeText={setNewNeed}
              onSubmitEditing={() => addNeed(newNeed)}
              placeholder="Add another need"
              placeholderTextColor={colors.textTertiary}
              style={styles.input}
              returnKeyType="done"
              accessibilityLabel="Add another need"
            />
            <Button label="Add" size="small" variant="outline" onPress={() => addNeed(newNeed)} disabled={!newNeed.trim()} />
          </View>
          <View style={styles.wrap}>
            {suggestedNeeds
              .filter((s) => !needs.includes(s))
              .map((s) => (
                <Chip key={s} label={s} icon="add" onPress={() => addNeed(s)} />
              ))}
          </View>
        </Section>
      </ScrollView>
      <BottomBar>
        <Button label="Show sitters" icon="search" onPress={() => router.push('/results')} />
      </BottomBar>
    </View>
  );
}

function Field({
  icon,
  label,
  value,
  hint,
}: {
  icon: ComponentProps<typeof Ionicons>['name'];
  label: string;
  value: string;
  hint?: string;
}) {
  return (
    <Pressable style={styles.field} accessibilityRole="button" accessibilityLabel={`${label}: ${value}`}>
      <Ionicons name={icon} size={22} color={colors.brandCoral} />
      <View style={{ flex: 1 }}>
        <AppText variant="caption" color="textSecondary">
          {label}
        </AppText>
        <AppText variant="label">{value}</AppText>
      </View>
      {hint && (
        <AppText variant="caption" color="textSecondary">
          {hint}
        </AppText>
      )}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  field: { flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, minHeight: 64 },
  hair: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border, marginLeft: 50 },
  addRow: { flexDirection: 'row', gap: space.xs, alignItems: 'center' },
  input: {
    flex: 1,
    minHeight: 44,
    backgroundColor: colors.surface,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: space.sm,
    color: colors.text,
    ...type.bodySmall,
  },
});
