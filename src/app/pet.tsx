import { useState } from 'react';
import { KeyboardAvoidingView, Platform, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { BottomBar } from '@/components/BottomBar';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon, IconName } from '@/components/Icon';
import { CareChangeCard } from '@/components/LiveStay';
import { Photo } from '@/components/Photo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Toast } from '@/components/Toast';
import { IconRow, Section } from '@/components/Section';
import { colors, radius, screenPadding, space, type } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { PetCare, pet, petHeadline, petRoutine, traitGroups } from '@/data/mock';

/**
 * Milo's profile. Erin describes his personality, routine and health once;
 * sitters see it, and the traits that need extra care pre-fill his needs in Care search.
 */
export default function PetProfile() {
  const { petCare, savePetCare, booking } = useApp();
  const [editing, setEditing] = useState(false);
  // Edits go into a draft so "Cancel" can throw them away.
  const [draft, setDraft] = useState<PetCare>(petCare);
  // Time of the last save; shows the "Saved" toast.
  const [savedAt, setSavedAt] = useState<number | null>(null);
  const c = editing ? draft : petCare;
  const headline = petHeadline(c);

  const startEditing = () => {
    setDraft(petCare);
    setEditing(true);
  };
  const set = (key: keyof Omit<PetCare, 'traits'>) => (value: string) => setDraft((d) => ({ ...d, [key]: value }));
  const toggleTrait = (id: string) =>
    setDraft((d) => ({ ...d, traits: d.traits.includes(id) ? d.traits.filter((t) => t !== id) : [...d.traits, id] }));

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader
        title={editing ? `Edit ${pet.name}'s profile` : `${pet.name}'s profile`}
        left={editing ? <TextButton label="Cancel" onPress={() => setEditing(false)} /> : undefined}
        right={editing ? undefined : <TextButton label="Edit" onPress={startEditing} />}
      />
      <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
        <ScrollView contentContainerStyle={styles.content} keyboardShouldPersistTaps="handled">
          {/* Who he is */}
          <View style={styles.hero}>
            <Photo uri={pet.photo} style={styles.photo} label={`Photo of ${pet.name}`} />
            <AppText variant="h2" accessibilityRole="header">
              {pet.name}
            </AppText>
            <AppText variant="body" color="textSecondary">
              {pet.breed} · {pet.age}
            </AppText>
            {headline && (
              <View style={{ marginTop: space.xxs }}>
                <Badge label={headline} tone="warning" icon="alert-circle-outline" />
              </View>
            )}
          </View>

          {!editing && booking?.stay?.careChange === 'approved' && <CareChangeCard />}

          <Card padded={false}>
            <Fact label="Sex" value={pet.sex} />
            <Fact label="Weight" value={pet.weight} />
            <Fact label="Rescue" value={pet.adopted} last />
          </Card>

          {/* Personality */}
          <Section
            title="Personality"
            caption={
              editing
                ? 'Tap everything that sounds like him. Traits with the alert icon need extra care and are shared with sitters as needs.'
                : 'Sitters see this before they reply.'
            }>
            <Card style={{ gap: space.md }}>
              {traitGroups.map((g) => {
                const shown = editing ? g.traits : g.traits.filter((t) => c.traits.includes(t.id));
                return (
                  <View key={g.title} style={{ gap: space.xs }}>
                    <View style={styles.groupTitle}>
                      <Icon name={g.icon} size={16} color={colors.textSecondary} />
                      <AppText variant="h6" color="textSecondary">
                        {g.title}
                      </AppText>
                    </View>
                    <View style={styles.wrap}>
                      {editing
                        ? shown.map((t) => (
                            <Chip
                              key={t.id}
                              label={t.label}
                              selected={c.traits.includes(t.id)}
                              icon={t.care ? 'alert-circle-outline' : undefined}
                              onPress={() => toggleTrait(t.id)}
                            />
                          ))
                        : shown.map((t) => (
                            <Badge
                              key={t.id}
                              label={t.label}
                              tone={t.care ? 'warning' : 'sage'}
                              icon={t.care ? 'alert-circle-outline' : 'checkmark'}
                            />
                          ))}
                      {!editing && shown.length === 0 && (
                        <AppText variant="bodySmall" color="textTertiary">
                          Nothing added yet
                        </AppText>
                      )}
                    </View>
                  </View>
                );
              })}
            </Card>
          </Section>

          {/* Routine */}
          <Section title="Daily routine" caption={editing ? 'Walk and dinner times are shared with sitters as needs.' : undefined}>
            <Card style={{ gap: space.md }}>
              {editing ? (
                <>
                  <Field icon="walk-outline" label="Walks" value={c.walks} onChange={set('walks')} placeholder="e.g. 7am and 6pm" />
                  <Field icon="restaurant-outline" label="Dinner" value={c.dinner} onChange={set('dinner')} placeholder="e.g. 5:30pm" />
                  <Field icon="bed-outline" label="Sleep" value={c.sleep} onChange={set('sleep')} placeholder="Where and how he sleeps" />
                  <Field icon="heart-outline" label="Likes" value={c.likes} onChange={set('likes')} placeholder="Favourite things" />
                </>
              ) : (
                petRoutine(c).map((r) => <IconRow key={r.label} icon={r.icon} label={r.label} value={r.value} />)
              )}
            </Card>
          </Section>

          {/* Settling in */}
          <Section title="How to help him settle" caption={editing ? undefined : 'Shared with every sitter you contact.'}>
            <Card>
              {editing ? (
                <Field label="Tips for someone new" value={c.settle} onChange={set('settle')} multiline placeholder="What helps him feel safe with someone new?" />
              ) : (
                <View style={styles.settle}>
                  <Icon name="leaf-outline" size={20} color={colors.sage} />
                  <AppText variant="body" style={{ flex: 1 }}>
                    {c.settle || 'Nothing added yet'}
                  </AppText>
                </View>
              )}
            </Card>
          </Section>

          {/* Health */}
          <Section title="Health">
            <Card style={{ gap: space.md }}>
              {editing ? (
                <>
                  <Field icon="shield-checkmark-outline" label="Vaccinations" value={c.vaccines} onChange={set('vaccines')} />
                  <Field icon="bandage-outline" label="Medication" value={c.meds} onChange={set('meds')} placeholder="None" />
                  <Field icon="alert-circle-outline" label="Allergies" value={c.allergies} onChange={set('allergies')} placeholder="None" />
                  <Field icon="medkit-outline" label="Vet" value={c.vet} onChange={set('vet')} />
                </>
              ) : (
                <>
                  <IconRow icon="shield-checkmark-outline" label="Vaccinations" value={c.vaccines || 'Not added'} />
                  <IconRow icon="bandage-outline" label="Medication" value={c.meds || 'None'} />
                  <IconRow icon="alert-circle-outline" label="Allergies" value={c.allergies || 'None'} />
                  <IconRow icon="medkit-outline" label="Vet" value={c.vet || 'Not added'} />
                </>
              )}
            </Card>
          </Section>
        </ScrollView>

        {editing && (
          <BottomBar>
            <Button
              label="Save changes"
              onPress={() => {
                savePetCare(draft);
                setEditing(false);
                setSavedAt(Date.now());
              }}
            />
          </BottomBar>
        )}
      </KeyboardAvoidingView>
      {savedAt && (
        <Toast
          id={savedAt}
          message={`${pet.name}'s profile is saved. His needs in Care search are updated too.`}
          onHide={() => setSavedAt(null)}
        />
      )}
    </View>
  );
}

function TextButton({ label, onPress }: { label: string; onPress: () => void }) {
  return (
    <Pressable onPress={onPress} accessibilityRole="button" hitSlop={8} style={styles.textButton}>
      <AppText variant="label" color="primary">
        {label}
      </AppText>
    </Pressable>
  );
}

function Fact({ label, value, last }: { label: string; value: string; last?: boolean }) {
  return (
    <View style={[styles.fact, !last && styles.factBorder]}>
      <AppText variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
        {label}
      </AppText>
      <AppText variant="label">{value}</AppText>
    </View>
  );
}

function Field({
  icon,
  label,
  value,
  onChange,
  placeholder,
  multiline,
}: {
  icon?: IconName;
  label: string;
  value: string;
  onChange: (v: string) => void;
  placeholder?: string;
  multiline?: boolean;
}) {
  return (
    <View style={{ gap: space.xxs }}>
      <View style={styles.groupTitle}>
        {icon && <Icon name={icon} size={16} color={colors.sage} />}
        <AppText variant="label">{label}</AppText>
      </View>
      <TextInput
        value={value}
        onChangeText={onChange}
        placeholder={placeholder}
        placeholderTextColor={colors.textTertiary}
        multiline={multiline}
        accessibilityLabel={label}
        style={[styles.input, multiline && styles.multiline]}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  content: { padding: screenPadding, gap: space.xl, paddingBottom: space.xxxl },
  hero: { alignItems: 'center', gap: space.xxs },
  photo: { width: 112, height: 112, borderRadius: 56, marginBottom: space.xs },
  fact: { flexDirection: 'row', alignItems: 'center', paddingHorizontal: space.md, minHeight: 48 },
  factBorder: { borderBottomWidth: StyleSheet.hairlineWidth, borderBottomColor: colors.border },
  groupTitle: { flexDirection: 'row', alignItems: 'center', gap: space.xxs },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  settle: { flexDirection: 'row', gap: space.sm, alignItems: 'flex-start' },
  textButton: { minHeight: 44, justifyContent: 'center', paddingHorizontal: space.xs },
  input: {
    minHeight: 44,
    backgroundColor: colors.surface,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    paddingHorizontal: space.sm,
    paddingVertical: space.xs,
    color: colors.text,
    ...type.bodySmall,
  },
  multiline: { minHeight: 96, textAlignVertical: 'top', paddingTop: space.sm },
});
