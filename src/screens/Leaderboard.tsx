import React, { useEffect, useMemo, useState } from 'react';
import { View, Text, StyleSheet, FlatList } from 'react-native';
import { colors, spacing } from '../theme/theme';
import { listenRecentMatches, listenPlayers } from '../services/db';
import type { Match, Player } from '../types';
import { computeWeeklyBest } from '../utils/weekly';

export default function Leaderboard() {
  const [matches, setMatches] = useState<Match[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);

  useEffect(() => {
    const u1 = listenRecentMatches(setMatches);
    const u2 = listenPlayers(setPlayers);
    return () => { u1(); u2(); };
  }, []);

  const week = useMemo(() => computeWeeklyBest(matches), [matches]);
  const winner = players.find(p => p.id === week.topPlayerId);
  const rows = Object.entries(week.winsByPlayer).sort((a,b) => b[1]-a[1]);

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Best Player of the Week</Text>
      {winner ? <Text style={styles.winner}>🏆 {winner.name} ({rows[0][1]} wins)</Text> : <Text>No matches this week.</Text>}
      <Text style={styles.subtitle}>Leaderboard</Text>
      <FlatList
        data={rows}
        keyExtractor={([pid]) => pid}
        renderItem={({ item, index }) => {
          const [pid, wins] = item;
          const p = players.find(pp => pp.id === pid);
          return (
            <View style={styles.row}>
              <Text style={styles.rank}>{index+1}</Text>
              <Text style={styles.player}>{p?.name || pid}</Text>
              <Text style={styles.wins}>{wins} wins</Text>
            </View>
          );
        }}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex: 1, backgroundColor: colors.bg, padding: spacing(2)},
  title: { fontSize: 22, fontWeight: '800', marginBottom: spacing(1)},
  subtitle: { marginTop: spacing(2), fontWeight: '800' },
  winner: { fontSize: 18, fontWeight: '800', color: colors.accent },
  row: { backgroundColor: 'white', padding: spacing(2), borderRadius: 12, flexDirection: 'row', alignItems: 'center', marginTop: spacing(1)},
  rank: { fontSize: 18, width: 24, fontWeight: '900' },
  player: { flex: 1, fontWeight: '700' },
  wins: { fontWeight: '700', color: colors.primary },
});
