import React from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing } from '../theme/theme';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList,'Home'>;

export default function Home({ navigation }: Props) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>🏸 Badminton Kids</Text>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Register')}>
        <Text style={styles.btnText}>Register Player</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('MatchSetup')}>
        <Text style={styles.btnText}>Start New Match</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('Leaderboard')}>
        <Text style={styles.btnText}>Leaderboard</Text>
      </TouchableOpacity>
      <TouchableOpacity style={styles.btn} onPress={() => navigation.navigate('History')}>
        <Text style={styles.btnText}>Match History</Text>
      </TouchableOpacity>
      <TouchableOpacity style={[styles.btn, styles.parent]} onPress={() => navigation.navigate('ParentPortal')}>
        <Text style={styles.btnText}>Parent Access</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, alignItems: 'center', justifyContent: 'center', padding: spacing(2)},
  title: { fontSize: 32, fontWeight: '800', color: colors.text, marginBottom: spacing(3) },
  btn: { backgroundColor: colors.primary, padding: spacing(2), borderRadius: 16, marginVertical: spacing(1), width: '80%', alignItems: 'center' },
  parent: { backgroundColor: colors.accent },
  btnText: { color: 'white', fontSize: 18, fontWeight: '700' },
});
