import React, { useEffect, useState } from 'react';
import { View, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { colors, spacing } from '../theme/theme';
import { listenLiveMatch, pointTo, startMatch, pauseMatch, endSet } from '../services/db';
import type { Match } from '../types';
import type { NativeStackScreenProps } from '@react-navigation/native-stack';
import type { RootStackParamList } from '../../App';
import { isSetComplete, winnerOfSet } from '../utils/badmintonRules';

type Props = NativeStackScreenProps<RootStackParamList,'Scoring'>;

export default function Scoring({ route }: Props) {
  const { matchId } = route.params;
  const [match, setMatch] = useState<Match | undefined>();
  const [setNum, setSetNum] = useState(1);

  useEffect(() => {
    const unsub = listenLiveMatch(matchId, setMatch);
    return () => unsub && unsub();
  }, [matchId]);

  if (!match) return <View style={styles.container}><Text>Loading...</Text></View>;

  const { sideA, sideB } = match;
  const a = sideA.score || 0;
  const b = sideB.score || 0;

  const onPoint = async (side: 'A'|'B') => {
    if (match.status !== 'live') await startMatch(match.id);
    await pointTo(match.id, side);
  };

  const onPause = async () => {
    await pauseMatch(match.id);
  };

  const onEndSet = async () => {
    const winner = winnerOfSet(a, b);
    if (!winner) return alert('Set not complete');
    await endSet(match.id, setNum, a, b, winner);
    setSetNum(setNum + 1);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.title}>Set {setNum}</Text>
      <View style={styles.scoreRow}>
        <TouchableOpacity style={[styles.scoreCard, styles.sideA]} onPress={() => onPoint('A')}>
          <Text style={styles.scoreLabel}>Side A</Text>
          <Text style={styles.score}>{a}</Text>
          <Text style={styles.tap}>Tap to +1</Text>
        </TouchableOpacity>
        <TouchableOpacity style={[styles.scoreCard, styles.sideB]} onPress={() => onPoint('B')}>
          <Text style={styles.scoreLabel}>Side B</Text>
          <Text style={styles.score}>{b}</Text>
          <Text style={styles.tap}>Tap to +1</Text>
        </TouchableOpacity>
      </View>
      <View style={styles.controls}>
        <TouchableOpacity style={[styles.btn, styles.pause]} onPress={onPause}><Text style={styles.btnText}>Pause</Text></TouchableOpacity>
        <TouchableOpacity style={[styles.btn, isSetComplete(a,b) ? styles.endReady : styles.disabled]} onPress={onEndSet}><Text style={styles.btnText}>End Set</Text></TouchableOpacity>
      </View>
      <Text style={styles.hint}>First to 21, win by 2 (cap at 30).</Text>
      {match.status === 'finished' && <Text style={styles.winner}>Winner: Side {match.winnerSide}</Text>}
    </View>
  );
}

const styles = StyleSheet.create({
  container: { flex:1, backgroundColor: colors.bg, padding: spacing(2)},
  title: { fontSize: 24, fontWeight: '800', marginBottom: spacing(2)},
  scoreRow: { flexDirection: 'row', justifyContent: 'space-between' },
  scoreCard: { flex: 1, backgroundColor: 'white', padding: spacing(3), borderRadius: 16, alignItems: 'center', marginHorizontal: spacing(0.5) },
  sideA: { borderWidth: 3, borderColor: '#93C5FD' },
  sideB: { borderWidth: 3, borderColor: '#FCA5A5' },
  scoreLabel: { fontSize: 16, fontWeight: '700', color: colors.mute },
  score: { fontSize: 48, fontWeight: '900', marginVertical: spacing(1)},
  tap: { color: colors.mute },
  controls: { flexDirection: 'row', marginTop: spacing(2), justifyContent: 'space-between' },
  btn: { flex: 1, alignItems: 'center', padding: spacing(2), borderRadius: 12, marginHorizontal: spacing(0.5) },
  pause: { backgroundColor: colors.mute },
  endReady: { backgroundColor: colors.accent },
  disabled: { backgroundColor: '#CBD5E1' },
  btnText: { color: 'white', fontWeight: '800' },
  hint: { marginTop: spacing(1), color: colors.mute },
  winner: { marginTop: spacing(2), fontSize: 18, fontWeight: '800' }
});
