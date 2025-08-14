import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { colors, spacing } from '../theme/theme';
import { listenRecentMatches } from '../services/db';
import type { Match } from '../types';

export default function History() {
  const [matches, setMatches] = useState<Match[]>([]);

  useEffect(() => {
    const unsub = listenRecentMatches(setMatches);
    return () => unsub();
  }, []);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Past Matches</Text>
      <FlatList
        data={matches.filter(m => m.status === 'finished')}
        keyExtractor={(m) => m.id}
        renderItem={({ item }) => (
          <View style={styles.card}>
            <Text style={styles.line}>Sets: {item.history?.length ?? 0}</Text>
            <Text style={styles.line}>Winner: {item.winnerSide ? `Side ${item.winnerSide}` : '-'}</Text>
            <Text style={styles.line}>Finished: {item.finishedAt ? new Date(item.finishedAt).toLocaleString() : '-'}</Text>
          </View>
        )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing(2)},
  title: { fontSize: 22, fontWeight: '800', marginBottom: spacing(1)},
  card: { backgroundColor: 'white', padding: spacing(2), borderRadius: 12, marginVertical: spacing(1)},
  line: { color: colors.text }
});
