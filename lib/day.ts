/** Same number for everyone on the same calendar day. */
export const dayNumber = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 86_400_000);

/** Walks a list in a fixed mixed-up order, one item for each day, without repeats until all were shown. */
export function pickOfTheDay<T>(items: T[], salt = 7, day = dayNumber()): T {
  const n = items.length;
  let step = Math.max(1, Math.floor(n * 0.618)) + (salt % 3);
  const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
  while (gcd(step, n) !== 1) step++;
  return items[(day * step + salt) % n];
}
