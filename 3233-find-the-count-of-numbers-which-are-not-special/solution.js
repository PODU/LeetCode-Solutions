// squares of primes (divisors 1, p, p^2 -> proper divisors 1, p). Sieve primes up
// to sqrt(r) and count those whose square lies in [l,r]; answer = total - that
// O(sqrt(r) log log)
/**
 * @param {number} l
 * @param {number} r
 * @return {number}
 */
var nonSpecialCount = function (l, r) {
  const total = r - l + 1;
  const hi = Math.floor(Math.sqrt(r));
  const sieve = new Uint8Array(hi + 1).fill(1);
  if (hi >= 0) sieve[0] = 0;
  if (hi >= 1) sieve[1] = 0;
  for (let i = 2; i * i <= hi; i++) if (sieve[i]) for (let j = i * i; j <= hi; j += i) sieve[j] = 0;
  let special = 0;
  for (let p = 2; p <= hi; p++) if (sieve[p]) { const sq = p * p; if (sq >= l && sq <= r) special++; }
  return total - special;
};
