import { Ionicons } from '@expo/vector-icons';
import { Tabs } from 'expo-router/js-tabs';
import { ComponentProps } from 'react';

import { colors, fonts } from '@/constants/theme';

type IconName = ComponentProps<typeof Ionicons>['name'];

function TabIcon({ focused, outline, filled }: { focused: boolean; outline: IconName; filled: IconName }) {
  return <Ionicons name={focused ? filled : outline} size={24} color={focused ? colors.primary : colors.textSecondary} />;
}

// Outline icon when inactive, filled icon when active (per the style guide).
const icon = (outline: IconName, filled: IconName) => {
  const render = ({ focused }: { focused: boolean }) => <TabIcon focused={focused} outline={outline} filled={filled} />;
  return render;
};

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.primary,
        tabBarInactiveTintColor: colors.textSecondary,
        tabBarLabelStyle: { fontFamily: fonts.bodyMedium, fontSize: 11 },
        tabBarStyle: { backgroundColor: colors.surface, borderTopColor: colors.border },
        sceneStyle: { backgroundColor: colors.ivory },
      }}>
      <Tabs.Screen name="index" options={{ title: 'Find care', tabBarIcon: icon('search-outline', 'search') }} />
      <Tabs.Screen name="bookings" options={{ title: 'Bookings', tabBarIcon: icon('calendar-outline', 'calendar') }} />
      <Tabs.Screen
        name="messages"
        options={{ title: 'Messages', tabBarIcon: icon('chatbubble-ellipses-outline', 'chatbubble-ellipses') }}
      />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('person-circle-outline', 'person-circle') }} />
    </Tabs>
  );
}
