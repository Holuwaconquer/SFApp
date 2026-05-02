import React from 'react';
import { StyleSheet, Text, View } from 'react-native';
import { colors } from '../theme/colors';
import { fontSizes, typography } from '../theme/typography';

export default function NotFound() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Page not found</Text>
      <Text style={styles.sub}>The page you're looking for doesn't exist.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, alignItems: 'center', justifyContent: 'center', padding: 24, backgroundColor: colors.white },
  title: { fontSize: fontSizes.lg, ...typography.bold, color: colors.textPrimary, marginBottom: 8 },
  sub: { color: colors.textSecondary }
});