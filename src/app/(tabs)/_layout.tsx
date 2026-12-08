import { Tabs } from 'expo-router/js-tabs';

import { colors, fonts } from '@/constants/theme';
import { useApp } from '@/context/AppContext';
import { unreadCount } from '@/data/conversation';
import { Icon, IconName } from '@/components/Icon';


function TabIcon({ focused, outline, filled }: { focused: boolean; outline: IconName; filled: IconName }) {
  return <Icon name={focused ? filled : outline} size={24} color={focused ? colors.primary : colors.textSecondary} />;
}

// Outline icon when inactive, filled icon when active (per the style guide).
const icon = (outline: IconName, filled: IconName) => {
  const render = ({ focused }: { focused: boolean }) => <TabIcon focused={focused} outline={outline} filled={filled} />;
  return render;
};

export default function TabLayout() {
  const { meetUpdate, meet, booking, seenMessages } = useApp();
  // A sitter's reply to a meet-and-greet, or a stay update Erin hasn't opened.
  const bookingNews = meetUpdate || (!!booking?.stay && !booking.stay.seen);
  const unread = unreadCount(meet, booking, seenMessages);
  const badgeStyle = { backgroundColor: colors.primary, color: colors.white, fontFamily: fonts.bodySemi, fontSize: 11 };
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
      <Tabs.Screen name="(home)" options={{ title: 'Find care', tabBarIcon: icon('search-outline', 'search') }} />
      <Tabs.Screen
        name="bookings"
        options={{
          title: 'Bookings',
          tabBarIcon: icon('calendar-outline', 'calendar'),
          // Badge appears when the sitter has replied and Erin hasn't looked yet.
          tabBarBadge: bookingNews ? 1 : undefined,
          tabBarBadgeStyle: badgeStyle,
          tabBarAccessibilityLabel: bookingNews ? 'Bookings, 1 new update' : 'Bookings',
        }}
      />
      <Tabs.Screen
        name="messages"
        options={{
          title: 'Messages',
          tabBarIcon: icon('chatbubble-ellipses-outline', 'chatbubble-ellipses'),
          // Badge = conversations with a sitter message Erin hasn't opened yet.
          tabBarBadge: unread > 0 ? unread : undefined,
          tabBarBadgeStyle: badgeStyle,
          tabBarAccessibilityLabel: unread > 0 ? `Messages, ${unread} unread` : 'Messages',
        }}
      />
      <Tabs.Screen name="profile" options={{ title: 'Profile', tabBarIcon: icon('person-circle-outline', 'person-circle') }} />
    </Tabs>
  );
}
