import { useState } from 'react';
import { Modal, Pressable, ScrollView, StyleSheet, TextInput, View } from 'react-native';

import { AppText } from '@/components/AppText';
import { Badge } from '@/components/Badge';
import { Button } from '@/components/Button';
import { Card } from '@/components/Card';
import { Chip } from '@/components/Chip';
import { Icon, IconName } from '@/components/Icon';
import { Logo } from '@/components/Logo';
import { ScreenHeader } from '@/components/ScreenHeader';
import { Section } from '@/components/Section';
import { ColorName, colorDocs, colors, radius, screenPadding, space, type, typeDocs } from '@/constants/theme';

const icons: IconName[] = [
  'search-outline',
  'calendar-outline',
  'chatbubble-ellipses-outline',
  'person-circle-outline',
  'home-outline',
  'paw-outline',
  'shield-checkmark-outline',
  'location-outline',
  'star-outline',
  'heart-outline',
];

const areas = ['Glebe', 'Old Ottawa South', 'Westboro'];

const layoutRules: [string, string][] = [
  ['Screen padding', '20 left and right'],
  ['Columns', 'Single column; 2 or 3 equal columns for tiles and buttons, 12 gap'],
  ['Between sections', '24–32'],
  ['Inside cards', '16 padding, 8–12 between items'],
  ['Baseline', 'Every size snaps to the 4-pt scale'],
  ['Bottom bar', 'Sticky actions above the safe area'],
];

export default function StyleGuide() {
  const [sheet, setSheet] = useState(false);
  const [chip, setChip] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [area, setArea] = useState(areas[0]);

  return (
    <View style={{ flex: 1, backgroundColor: colors.ivory }}>
      <ScreenHeader title="Style guide" />
      <ScrollView contentContainerStyle={styles.content}>
        <View style={{ gap: space.xs }}>
          <AppText variant="h2">PawConnect design system</AppText>
          <AppText variant="body" color="textSecondary">
            Warm, calm and modern. One confident coral, soft ivory space, rounded cards and plain, reassuring words.
          </AppText>
        </View>

        {/* LOGO */}
        <Section title="Logo" caption="Paw pin: a map pin (close to home) holding a paw (pet care).">
          <Card style={styles.logoBox}>
            <Logo variant="full" size={44} />
            <AppText variant="caption" color="textSecondary">
              Primary · full logo
            </AppText>
          </Card>
          <View style={styles.row}>
            <Card style={[styles.logoSmall]}>
              <Logo variant="compact" size={48} />
              <AppText variant="caption" color="textSecondary">
                Compact
              </AppText>
            </Card>
            <View style={[styles.logoSmall, styles.coralBox]}>
              <Logo variant="compact" color="ivory" size={48} />
              <AppText variant="caption" style={{ color: colors.ivory }}>
                On coral (splash)
              </AppText>
            </View>
          </View>
          <View style={[styles.logoBox, styles.coralBox]}>
            <Logo variant="full" color="ivory" size={40} />
          </View>
        </Section>

        {/* COLOR */}
        <Section title="Color" caption="All text pairings meet WCAG AA (4.5:1) unless marked large text only.">
          <View style={styles.swatches}>
            {colorDocs.map((c) => (
              <View key={c.name} style={styles.swatch}>
                <View style={[styles.swatchColor, { backgroundColor: colors[c.name] }]} />
                <View style={{ padding: space.xs, gap: 2 }}>
                  <AppText variant="h6">{c.label}</AppText>
                  <AppText variant="caption" color="textSecondary">
                    {colors[c.name]}
                  </AppText>
                  <AppText variant="caption">{c.usage}</AppText>
                  {c.contrast && (
                    <AppText variant="caption" color="sage">
                      {c.contrast}
                    </AppText>
                  )}
                </View>
              </View>
            ))}
          </View>
          <Card style={{ gap: space.sm }}>
            <AppText variant="h6">What the colors mean</AppText>
            {colorMeanings.map((m) => (
              <View key={m.color} style={styles.note}>
                <View style={[styles.meaningDot, { backgroundColor: colors[m.color] }]} />
                <AppText variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
                  {m.text}
                </AppText>
              </View>
            ))}
          </Card>
          <Card style={{ gap: space.xs }}>
            <AppText variant="h6">Interaction states</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              Pressed: darker shade + scale 0.98. Selected / focus: coral tint background with primary border.
              Disabled: #EDE7E0 background with tertiary text.
            </AppText>
          </Card>
        </Section>

        {/* TYPE */}
        <Section title="Typography" caption="Plus Jakarta Sans for headings, Inter for body and UI.">
          <Card style={{ gap: space.md }}>
            {typeDocs.map((t) => (
              <View key={t.variant} style={{ gap: 2 }}>
                <AppText variant={t.variant}>{t.variant === 'button' ? 'Request meet-and-greet' : 'Find care for Milo'}</AppText>
                <AppText variant="caption" color="textSecondary">
                  {t.spec}
                </AppText>
              </View>
            ))}
          </Card>
        </Section>

        {/* BUTTONS */}
        <Section title="Buttons" caption="Radius 14 · min height 52 · Inter SemiBold 16.">
          <Card style={{ gap: space.sm }}>
            <AppText variant="h6">Primary: the main action</AppText>
            <Button label="Default" />
            <Button label="Pressed" forcePressed />
            <Button label="Disabled" disabled />
            <AppText variant="h6" style={{ marginTop: space.xs }}>
              Secondary: another option
            </AppText>
            <Button label="Default" variant="secondary" />
            <Button label="Pressed" variant="secondary" forcePressed />
            <Button label="With icon" variant="secondary" icon="chatbubble-ellipses-outline" />
            <AppText variant="h6" style={{ marginTop: space.xs }}>
              Text
            </AppText>
            <Button label="Text button" variant="ghost" />
            <View style={styles.note}>
              <Icon name="hand-left-outline" size={18} color={colors.textSecondary} />
              <AppText variant="caption" color="textSecondary" style={{ flex: 1 }}>
                Hover: phones have no hover, so pressed is the touch feedback. On web or desktop, hover uses the
                pressed shade ({colors.primaryPressed}) without the scale.
              </AppText>
            </View>
          </Card>
        </Section>

        {/* INPUTS, CHIPS, BADGES */}
        <Section title="Inputs, chips and badges">
          <Card style={{ gap: space.md }}>
            <View style={{ gap: 6 }}>
              <AppText variant="label">Label</AppText>
              <TextInput placeholder="Placeholder text" placeholderTextColor={colors.textTertiary} style={styles.input} />
              <AppText variant="caption" color="textSecondary">
                Input · radius 12 · 1px border · min height 48
              </AppText>
            </View>
            <View style={{ gap: 6 }}>
              <AppText variant="label">Focused</AppText>
              <View style={[styles.input, styles.inputFocus]}>
                <AppText variant="bodySmall">Glebe, Ottawa</AppText>
              </View>
            </View>
            <View style={{ gap: 6 }}>
              <AppText variant="label">Error</AppText>
              <View style={[styles.input, { borderColor: colors.error }]}>
                <AppText variant="bodySmall" color="textTertiary">
                  Add a date
                </AppText>
              </View>
              <AppText variant="caption" color="error">
                Please choose your dates
              </AppText>
            </View>
            <View style={{ gap: 6 }}>
              <AppText variant="label">Dropdown</AppText>
              <Pressable
                onPress={() => setMenuOpen(!menuOpen)}
                accessibilityRole="button"
                accessibilityLabel={`Area, ${area}`}
                accessibilityState={{ expanded: menuOpen }}
                style={[styles.input, styles.select, menuOpen && styles.inputFocus]}>
                <AppText variant="bodySmall">{area}</AppText>
                <Icon name={menuOpen ? 'chevron-up' : 'chevron-down'} size={18} color={colors.textSecondary} />
              </Pressable>
              {menuOpen && (
                <View style={styles.menu}>
                  {areas.map((a) => (
                    <Pressable
                      key={a}
                      onPress={() => {
                        setArea(a);
                        setMenuOpen(false);
                      }}
                      accessibilityRole="menuitem"
                      accessibilityState={{ selected: a === area }}
                      style={({ pressed }) => [styles.menuItem, (pressed || a === area) && { backgroundColor: colors.coralTint }]}>
                      <AppText variant="bodySmall" style={a === area ? { color: colors.coralTintText } : undefined}>
                        {a}
                      </AppText>
                      {a === area && <Icon name="checkmark" weight="semibold" size={18} color={colors.coralTintText} />}
                    </Pressable>
                  ))}
                </View>
              )}
              <AppText variant="caption" color="textSecondary">
                Same field style with a chevron. Open = primary border; selected option in coral tint with a check. Long
                lists open in a bottom sheet instead (like the area picker).
              </AppText>
            </View>
            <View style={styles.wrap}>
              <Chip label="Default chip" />
              <Chip label="Selected chip" selected={chip} onPress={() => setChip(!chip)} />
              <Chip label="Removable" selected removable />
            </View>
            <View style={styles.wrap}>
              <Badge label="Verified" icon="shield-checkmark-outline" />
              <Badge label="Anxious dogs" />
              <Badge label="Confirmed" tone="success" />
              <Badge label="Pending" tone="warning" />
              <Badge label="Neutral" tone="neutral" />
            </View>
          </Card>
        </Section>

        {/* CARDS & MODAL */}
        <Section title="Cards and modals" caption="Cards: white, radius 16, 1px border, very soft shadow. Sheets: radius 24 on top.">
          <Card style={{ gap: 4 }}>
            <AppText variant="h5">Card title</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              Supporting text sits in secondary color.
            </AppText>
          </Card>
          <Button label="Open bottom sheet" variant="secondary" icon="albums-outline" onPress={() => setSheet(true)} />
        </Section>

        {/* NAVIGATION */}
        <Section title="Navigation">
          <Card style={{ gap: space.sm }}>
            <AppText variant="bodySmall">
              Nav bar: back chevron (44×44 target) + centered H5 title on ivory, hairline bottom border.
            </AppText>
            <View style={styles.tabDemo}>
              {(
                [
                  ['search', 'Find care', true],
                  ['calendar-outline', 'Bookings', false],
                  ['chatbubble-ellipses-outline', 'Messages', false],
                  ['person-circle-outline', 'Profile', false],
                ] as [IconName, string, boolean][]
              ).map(([icon, label, active]) => (
                <View key={label} style={styles.tabItem}>
                  <Icon name={icon} size={22} color={active ? colors.primary : colors.textSecondary} />
                  <AppText variant="caption" style={{ color: active ? colors.primary : colors.textSecondary }}>
                    {label}
                  </AppText>
                </View>
              ))}
            </View>
            <AppText variant="bodySmall" color="textSecondary">
              Tab bar: 4 tabs. Active = primary coral (filled symbol where one exists); inactive = outline symbol in secondary text.
            </AppText>
          </Card>
        </Section>

        {/* ICONS */}
        <Section title="Icons" caption="Apple SF Symbols (Human Interface Guidelines), regular weight, outline style, 20–24px. Filled only for the active tab. Android shows matching Ionicons, since SF Symbols are licensed for Apple platforms only.">
          <Card style={styles.iconGrid}>
            {icons.map((i) => (
              <Icon key={i} name={i} size={24} color={colors.text} />
            ))}
          </Card>
        </Section>

        {/* SPACING */}
        <Section title="Spacing and radii" caption="4-pt scale. Screen side padding 20. Min touch target 44×44.">
          <Card style={{ gap: space.xs }}>
            {[4, 8, 12, 16, 20, 24, 32, 40].map((n) => (
              <View key={n} style={styles.spaceRow}>
                <AppText variant="caption" color="textSecondary" style={{ width: 28 }}>
                  {n}
                </AppText>
                <View style={[styles.spaceBar, { width: n * 4 }]} />
              </View>
            ))}
          </Card>
          <View style={styles.wrap}>
            {(
              [
                ['Chips', radius.pill],
                ['Inputs', radius.input],
                ['Buttons', radius.button],
                ['Cards', radius.card],
                ['Sheets', radius.sheet],
              ] as const
            ).map(([label, r]) => (
              <View key={label} style={{ alignItems: 'center', gap: 4 }}>
                <View style={[styles.radiusBox, { borderRadius: Math.min(r, 32) }]} />
                <AppText variant="caption" color="textSecondary">
                  {label} {r === 999 ? 'pill' : r}
                </AppText>
              </View>
            ))}
          </View>
        </Section>

        {/* LAYOUT AND GRID */}
        <Section title="Layout and grid" caption="Mobile-first, single column, built on the 4-pt scale.">
          <Card style={{ gap: space.md }}>
            {/* Mini screen: shaded side margins, a full-width card, a 2-column tile row and a sticky bar. */}
            <View style={styles.gridDemo} accessibilityLabel="Layout example: 20 point side margins, full-width card, two-column tiles, sticky bottom bar">
              <View style={styles.gridMargin} />
              <View style={styles.gridBody}>
                <View style={[styles.gridBlock, { height: 28 }]} />
                <View style={styles.gridCols}>
                  <View style={[styles.gridBlock, { flex: 1, height: 40 }]} />
                  <View style={[styles.gridBlock, { flex: 1, height: 40 }]} />
                </View>
                <View style={[styles.gridBlock, { height: 22 }]} />
                <View style={[styles.gridBlock, styles.gridBar]} />
              </View>
              <View style={styles.gridMargin} />
            </View>
            {layoutRules.map(([k, v]) => (
              <View key={k} style={styles.ruleRow}>
                <AppText variant="label" style={{ width: 120 }}>
                  {k}
                </AppText>
                <AppText variant="bodySmall" color="textSecondary" style={{ flex: 1 }}>
                  {v}
                </AppText>
              </View>
            ))}
          </Card>
        </Section>

        {/* VOICE */}
        <Section title="Voice">
          <Card style={{ gap: space.xs }}>
            <AppText variant="bodySmall">Warm, calm, reassuring, plain. Sentence case. Short.</AppText>
            <AppText variant="bodySmall" color="textSecondary">
              {'“Find care for Milo” · “Request meet-and-greet” · “You’re all set”'}
            </AppText>
          </Card>
        </Section>
      </ScrollView>

      <Modal visible={sheet} transparent animationType="slide" onRequestClose={() => setSheet(false)}>
        <Pressable style={styles.overlay} onPress={() => setSheet(false)} accessibilityLabel="Close sheet" />
        <View style={styles.sheet}>
          <View style={styles.grabber} />
          <AppText variant="h3">Bottom sheet</AppText>
          <AppText variant="body" color="textSecondary">
            Used for quick choices and confirmations. Radius 24 on the top corners, dimmed background behind.
          </AppText>
          <Button label="Got it" onPress={() => setSheet(false)} />
        </View>
      </Modal>
    </View>
  );
}

const colorMeanings: { color: ColorName; text: string }[] = [
  { color: 'primary', text: 'Coral: you can tap it. Solid is the main action, outlined is another option.' },
  { color: 'sage', text: 'Green: good news, like verified, confirmed or a good match. Never a button.' },
  { color: 'warning', text: 'Amber: good to know, like a trait that needs extra care.' },
  { color: 'attentionTint', text: 'Yellow: something was different today, like a half-eaten dinner. Only in Stay updates, always with an icon or words.' },
];

const styles = StyleSheet.create({
  meaningDot: { width: 16, height: 16, borderRadius: 8, marginTop: 2 },
  content: { padding: screenPadding, gap: space.xxl, paddingBottom: space.xxxl * 2 },
  row: { flexDirection: 'row', gap: space.sm },
  wrap: { flexDirection: 'row', flexWrap: 'wrap', gap: space.xs },
  logoBox: { alignItems: 'center', gap: space.sm, paddingVertical: space.xl, borderRadius: radius.card },
  logoSmall: { flex: 1, alignItems: 'center', gap: space.xs, paddingVertical: space.lg, borderRadius: radius.card },
  coralBox: { backgroundColor: colors.brandCoral },
  swatches: { flexDirection: 'row', flexWrap: 'wrap', gap: space.sm },
  swatch: {
    width: '47.5%',
    backgroundColor: colors.surface,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  swatchColor: { height: 56, borderBottomWidth: 1, borderBottomColor: colors.border },
  input: {
    minHeight: 48,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    paddingHorizontal: space.sm,
    justifyContent: 'center',
    color: colors.text,
    ...type.bodySmall,
  },
  inputFocus: { borderColor: colors.primary, borderWidth: 2, backgroundColor: colors.surface },
  note: { flexDirection: 'row', gap: space.xs, alignItems: 'flex-start', marginTop: space.xxs },
  select: { flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' },
  menu: {
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.surface,
    overflow: 'hidden',
  },
  menuItem: {
    minHeight: 44,
    paddingHorizontal: space.sm,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  gridDemo: {
    flexDirection: 'row',
    height: 180,
    borderRadius: radius.input,
    borderWidth: 1,
    borderColor: colors.border,
    backgroundColor: colors.ivory,
    overflow: 'hidden',
  },
  gridMargin: { width: space.lg, backgroundColor: colors.coralTint },
  gridBody: { flex: 1, paddingVertical: space.sm, gap: space.xs },
  gridCols: { flexDirection: 'row', gap: space.xs },
  gridBlock: { backgroundColor: colors.surface, borderWidth: 1, borderColor: colors.border, borderRadius: 6 },
  gridBar: { marginTop: 'auto', height: 26, backgroundColor: colors.sageTint, borderColor: colors.sageTint },
  ruleRow: { flexDirection: 'row', gap: space.sm, alignItems: 'baseline' },
  tabDemo: {
    flexDirection: 'row',
    borderTopWidth: 1,
    borderColor: colors.border,
    paddingTop: space.xs,
  },
  tabItem: { flex: 1, alignItems: 'center', gap: 2 },
  iconGrid: { flexDirection: 'row', flexWrap: 'wrap', gap: space.lg, justifyContent: 'center' },
  spaceRow: { flexDirection: 'row', alignItems: 'center', gap: space.xs },
  spaceBar: { height: 12, backgroundColor: colors.coralTint, borderWidth: 1, borderColor: colors.brandCoral, borderRadius: 2 },
  radiusBox: { width: 56, height: 56, backgroundColor: colors.coralTint, borderWidth: 1, borderColor: colors.primary },
  overlay: { flex: 1, backgroundColor: colors.overlay },
  sheet: {
    backgroundColor: colors.surface,
    borderTopLeftRadius: radius.sheet,
    borderTopRightRadius: radius.sheet,
    padding: space.xl,
    paddingBottom: space.xxxl,
    gap: space.md,
  },
  grabber: { alignSelf: 'center', width: 40, height: 5, borderRadius: 3, backgroundColor: colors.border },
});
