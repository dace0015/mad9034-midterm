import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon, IconName } from '@/components/Icon';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Section } from '@/components/Section';
import { colors, radius, screenPadding, space, type } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { AreaPickerSheet } from '@/components/AreaPickerSheet';
import { DatePickerSheet } from '@/components/DatePickerSheet';
import { careTypes, getCareType, pet, suggestedNeeds } from '@/data/mock';
import { useTrip } from '@/hooks/useTrip';

export default function CareSearch() {
  const { needs, setNeeds, careType, setCareType, dates, setDates, confirmDates, areaId, setAreaId } = useApp();
  const care = getCareType(careType);
  const trip = useTrip();
  const [newNeed, setNewNeed] = useState('');
  const [picker, setPicker] = useState<'dates' | 'area' | null>(null);

  const removeNeed = (n: string) => setNeeds(needs.filter((x) => x !== n));
  const addNeed = (n: string) => {
    const v = n.trim();
    if (v && !needs.includes(v)) setNeeds([...needs, v]);
    setNewNeed('');
  };

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title={care.title} />
      <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
        <Section title="Type of care">
          <View style={styles.wrap}>
            {careTypes.map((c) => (
              <Chip key={c.id} label={c.label} selected={careType === c.id} onPress={() => setCareType(c.id)} />
            ))}
          </View>
        </Section>

        <Card padded={false}>
          <Field
            icon="calendar-outline"
            label="Dates"
            value={trip.info.datesLabel}
            hint={trip.length}
            onPress={() => setPicker('dates')}
          />
          <View style={styles.hair} />
          <Field
            icon={trip.isHome ? 'home-outline' : 'location-outline'}
            label="Area"
            value={`${trip.area.name}, Ottawa`}
            hint={trip.isHome ? 'Your home' : undefined}
            onPress={() => setPicker('area')}
          />
          <View style={styles.hair} />
          <Field icon="paw-outline" label="Pet" value={`${pet.name} · ${pet.breed}`} onPress={() => router.push('/pet')} />
        </Card>

        <Section
          title={`${pet.name}'s needs`}
          caption="Pre-filled from his profile. Changes here apply to this trip only."
          right={
            <Pressable onPress={() => router.push('/pet')} accessibilityRole="button" hitSlop={10} style={styles.link}>
              <AppText variant="label" color="primary">
                Edit profile
              </AppText>
            </Pressable>
          }>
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
            <Button label="Add" size="small" variant="secondary" onPress={() => addNeed(newNeed)} disabled={!newNeed.trim()} />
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
      <BottomBar aboveTabBar>
        <Button label="Show sitters" icon="search" onPress={() => {
            // Showing sitters accepts the dates on screen, even if Erin kept the default weekend.
            confirmDates();
            router.push('/results');
          }}
        />
      </BottomBar>

      <DatePickerSheet
        visible={picker === 'dates'}
        value={dates}
        overnight={careType !== 'day'}
        onClose={() => setPicker(null)}
        onDone={(d) => {
          setDates(d);
          setPicker(null);
        }}
      />
      <AreaPickerSheet
        visible={picker === 'area'}
        value={areaId}
        onClose={() => setPicker(null)}
        onSelect={(a) => {
          setAreaId(a);
          setPicker(null);
        }}
      />
    </View>
  );
}

function Field({
  icon,
  label,
  value,
  hint,
  onPress,
}: {
  icon: IconName;
  label: string;
  value: string;
  hint?: string;
  onPress?: () => void;
}) {
  return (
    <Pressable
      onPress={onPress}
      disabled={!onPress}
      style={({ pressed }) => [styles.field, pressed && { backgroundColor: colors.ivory }]}
      accessibilityRole={onPress ? 'button' : undefined}
      accessibilityLabel={`${label}: ${value}${onPress ? '. Change' : ''}`}>
      <Icon name={icon} size={22} color={colors.brandCoral} />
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
      {onPress && <Icon name="chevron-forward" size={18} color={colors.textTertiary} />}
    </Pressable>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  field: { flexDirection: 'row', alignItems: 'center', gap: space.sm, padding: space.md, minHeight: 64 },
  hair: { height: StyleSheet.hairlineWidth, backgroundColor: colors.border, marginLeft: 50 },
  link: { minHeight: 44, justifyContent: 'center', marginLeft: space.sm },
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
