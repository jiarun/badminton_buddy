import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { colors, spacing } from '../theme/theme';

export default function ParentPortal() {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>Parent Oversight</Text>
      <Text style={styles.p}>• Anonymous auth by default; no child email needed.</Text>
      <Text style={styles.p}>• Keep profiles minimal: name, age, avatar (optional).</Text>
      <Text style={styles.p}>• Data is stored in Firebase with security rules (see README).</Text>
      <Text style={styles.p}>• You can export match data from Firestore for reports.</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: colors.bg, padding: spacing(2)},
  title: { fontSize: 22, fontWeight: '800', marginBottom: spacing(1)},
  p: { marginBottom: spacing(1), color: colors.text }
});
