import { db } from './firebase';
import { addDoc, collection, doc, getDoc, onSnapshot, orderBy, query, serverTimestamp, setDoc, updateDoc, where, getDocs } from 'firebase/firestore';
import { Match, Player, Club } from '../types';

export async function createPlayer(player: Omit<Player,'id'|'createdAt'>) {
  const ref = await addDoc(collection(db, 'players'), {
    ...player,
    createdAt: Date.now(),
  });
  return ref.id;
}

export async function getPlayer(id: string) {
  const d = await getDoc(doc(db, 'players', id));
  return d.exists() ? ({ id: d.id, ...d.data() } as Player) : undefined;
}

export function listenPlayers(cb: (players: Player[]) => void) {
  return onSnapshot(query(collection(db, 'players'), orderBy('createdAt','desc')), snap => {
    cb(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
  });
}

export async function createClub(name: string) {
  const ref = await addDoc(collection(db, 'clubs'), {
    name, createdAt: Date.now()
  });
  return ref.id;
}

export function listenClubs(cb: (clubs: Club[]) => void) {
  return onSnapshot(query(collection(db, 'clubs'), orderBy('createdAt','desc')), snap => {
    cb(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
  });
}

export async function createMatch(match: Omit<Match,'id'|'createdAt'|'status'|'history'>) {
  const ref = await addDoc(collection(db, 'matches'), {
    ...match,
    createdAt: Date.now(),
    status: 'pending',
    history: [],
  });
  return ref.id;
}

export function listenLiveMatch(id: string, cb: (match: Match | undefined) => void) {
  return onSnapshot(doc(db, 'matches', id), docSnap => {
    cb(docSnap.exists() ? ({ id: docSnap.id, ...(docSnap.data() as any) }) : undefined);
  });
}

export async function startMatch(id: string) {
  await updateDoc(doc(db, 'matches', id), { status: 'live', startedAt: Date.now() });
}

export async function pauseMatch(id: string) {
  await updateDoc(doc(db, 'matches', id), { status: 'paused' });
}

export async function pointTo(id: string, side: 'A'|'B') {
  const d = await getDoc(doc(db, 'matches', id));
  if (!d.exists()) return;
  const m = d.data() as Match;
  const sideKey = side === 'A' ? 'sideA' : 'sideB';
  const current = m[sideKey].score || 0;
  (m as any)[sideKey].score = current + 1;
  await setDoc(doc(db, 'matches', id), m);
}

export async function endSet(id: string, setNum: number, a: number, b: number, winner: 'A'|'B') {
  const d = await getDoc(doc(db, 'matches', id));
  if (!d.exists()) return;
  const m = d.data() as Match;
  m.history = [...(m.history||[]), { set: setNum, a, b }];
  m.sideA.score = 0;
  m.sideB.score = 0;
  if (winner) {
    const winsA = m.history.filter(h => h.a > h.b).length + (winner === 'A' ? 1 : 0);
    const winsB = m.history.filter(h => h.b > h.a).length + (winner === 'B' ? 1 : 0);
    if (winsA > Math.floor(m.bestOf/2) || winsB > Math.floor(m.bestOf/2)) {
      m.status = 'finished';
      m.finishedAt = Date.now();
      m.winnerSide = winsA > winsB ? 'A' : 'B';
    }
  }
  await setDoc(doc(db, 'matches', id), m);
}

export function listenRecentMatches(cb: (matches: Match[]) => void) {
  return onSnapshot(query(collection(db, 'matches'), orderBy('createdAt','desc')), snap => {
    cb(snap.docs.map(d => ({ id: d.id, ...(d.data() as any) })));
  });
}

export async function getMatchesInRange(start: number, end: number) {
  const qref = query(collection(db, 'matches'), where('finishedAt','>=',start), where('finishedAt','<=',end), orderBy('finishedAt','desc'));
  const snaps = await getDocs(qref);
  return snaps.docs.map(d => ({ id: d.id, ...(d.data() as any) })) as Match[];
}
