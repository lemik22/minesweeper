export function shuffleArray<T>(arr: T[]): T[] {
  const copy = [...arr]
  for (let i = arr.length - 1; i > 0 ; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy;
}