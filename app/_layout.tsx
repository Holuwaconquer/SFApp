import { Stack } from 'expo-router';
import FontProvider from '../components/FontProvider';

export default function RootLayout() {
  return (
    <FontProvider>
      <Stack screenOptions={{ headerShown: false }}>
        <Stack.Screen name="index" />
        <Stack.Screen name="onboarding" />
        <Stack.Screen name="auth/login" />
        <Stack.Screen name="auth/email-code" />
        <Stack.Screen name="auth/create-pin" />
        <Stack.Screen name="auth/confirm-pin" />
        <Stack.Screen name="auth/pin-success" />
        <Stack.Screen name="auth/verification" />
        <Stack.Screen name="(tabs)" />
      </Stack>
    </FontProvider>
  );
}