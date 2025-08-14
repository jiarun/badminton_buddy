export function nextPoint(current: number) {
  return current + 1;
}

export function isSetComplete(a: number, b: number, setTo = 21) {
  const max = 30;
  if (a >= setTo || b >= setTo) {
    if (Math.abs(a - b) >= 2) return true;
    if (a === max || b === max) return true;
  }
  return false;
}

export function winnerOfSet(a: number, b: number) {
  if (!isSetComplete(a, b)) return undefined;
  return a > b ? 'A' : 'B';
}
