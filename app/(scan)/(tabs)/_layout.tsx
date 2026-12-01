/** @jsxImportSource nativewind */
import { Tabs } from 'expo-router';
import { Clock, ScanQrCode } from 'lucide-react-native';
import { View } from 'react-native';

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: '#ec0a2f',
        tabBarInactiveTintColor: '#9CA3AF',
        tabBarLabelStyle: { fontSize: 11, fontWeight: '600' },
        tabBarStyle: {
          borderTopWidth: 1,
          borderTopColor: '#F3F4F6',
          elevation: 0,
          shadowOpacity: 0,
          height: 80,
          paddingBottom: 14,
          paddingTop: 0,
          position: 'relative',
        },
        tabBarItemStyle: {
          paddingTop: 0,
          position: 'relative',
        },
        tabBarIcon: undefined,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          title: 'Scanner',
          tabBarIcon: ({ color, focused }) => (
            <View className="items-center">
              <View
                className="absolute -top-[10px] h-[1.5px] w-12"
                style={{ backgroundColor: focused ? '#ec0a2f' : 'transparent' }}
              />
              <ScanQrCode size={20} color={color} strokeWidth={1.5} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="gate-logs"
        options={{
          title: 'Gate logs',
          tabBarIcon: ({ color, focused }) => (
            <View className="items-center">
              <View
                className="absolute -top-[10px] h-[1.5px] w-12"
                style={{ backgroundColor: focused ? '#ec0a2f' : 'transparent' }}
              />
              <Clock size={20} color={color} strokeWidth={1.5} />
            </View>
          ),
        }}
      />
    </Tabs>
  );
}
