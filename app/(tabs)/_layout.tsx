import { Stack } from 'expo-router';

export default function TabsLayout() {
  return (
    <Stack screenOptions={{ headerShown: false }}>
      <Stack.Screen name="home" />
      <Stack.Screen name="jobs" />
      <Stack.Screen name="messages" />
      <Stack.Screen name="wallet" />
      <Stack.Screen name="withdrawal" />
      <Stack.Screen name="profile" />
      <Stack.Screen name="tasks" />
    </Stack>
  );
}
