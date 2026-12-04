import { Stack } from 'expo-router';

import { colors } from '@/constants/theme';

/**
 * Find care tab: Home and the browsing screens (Care search, Results, Sitter search)
 * stack here, so the tab bar stays visible while Erin explores.
 * From the sitter profile onward, screens open above the tabs (Airbnb style)
 * so the booking flow has her full attention.
 */
export const unstable_settings = { anchor: 'index' };

export default function HomeStack() {
  return <Stack screenOptions={{ headerShown: false, contentStyle: { backgroundColor: colors.ivory } }} />;
}
