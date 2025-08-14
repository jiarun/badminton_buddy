import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { colors, spacing } from '../theme/theme';
import { createMatch, listenPlayers } from '../services/db';
import type { Player } from '../types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';

type Props = NativeStackScreenProps<RootStackParamList,'MatchSetup'>;

export default function MatchSetup({ navigation }: Props) {
  const [players, setPlayers] = useState<Player[]>([]);
  const [a, setA] = useState<string>('');
  const [b, setB] = useState<string>('');
  const [mode, setMode] = useState<'singles'|'doubles'>('singles');

  useEffect(() => {
    const unsub = listenPlayers(setPlayers);
    return () => unsub();
  }, []);

  const start = async () => {
    if (!a || !b) return alert('Pick players for both sides');
    const id = await createMatch({
      mode,
      sideA: { players: a.split(',').map(s => s.trim()), score: 0 },
      sideB: { players: b.split(',').map(s => s.trim()), score: 0 },
      bestOf: 3,
      setTo: 21,
    } as any);
    navigation.navigate('Scoring', { matchId: id });
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>New Match</Text>
      <View style={styles.row}>
        <TouchableOpacity style={[styles.toggle, mode==='singles' && styles.toggleActive]} onPress={() => setMode('singles')}><Text>Singles</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.toggle, mode==='doubles' && styles.toggleActive]} onPress={() => setMode('doubles')}><Text>Doubles</Text></TouchableOpacity>
      </View>
      <Text style={styles.help}>Enter player IDs comma-separated per side (temporary simple picker).</Text>
      <TextInput style={styles.input} placeholder="Side A player IDs (1 or 2)" value={a} onChangeText={setA} />
      <TextInput style={styles.input} placeholder="Side B player IDs (1 or 2)" value={b} onChangeText={setB} />
      <TouchableOpacity style={styles.btn} onPress={start}><Text style={styles.btnText}>Start Match</Text></TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing(2) },
  title: { fontSize: 24, fontWeight: '800', marginBottom: spacing(2)},
  row: { flexDirection: 'row', marginBottom: spacing(2)},
  toggle: { backgroundColor: 'white', padding: spacing(1), borderRadius: 12, marginRight: spacing(1)},
  toggleActive: { backgroundColor: '#D1FAE5' },
  help: { color: colors.mute, marginBottom: spacing(1)},
  input: { backgroundColor: 'white', padding: spacing(2), borderRadius: 12, marginBottom: spacing(1)},
  btn: { backgroundColor: colors.primary, padding: spacing(2), borderRadius: 12, alignItems: 'center', marginTop: spacing(2)},
  btnText: { color: 'white', fontWeight: '700' },
});
