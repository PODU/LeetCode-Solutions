// reverse digits, sieve range [min, max], sum primes. O(max log log max)
/**
 * @param {number} n
 * @return {number}
 */
var sumOfPrimesInRange = function (n) {
  const r = Number(String(n).split('').reverse().join(''));
  const lo = Math.min(n, r), hi = Math.max(n, r);
  const comp = new Uint8Array(hi + 1);
  let sum = 0;
  for (let i = 2; i <= hi; i++) {
    if (!comp[i]) {
      if (i >= lo) sum += i;
      for (let j = i * i; j <= hi; j += i) comp[j] = 1;
    }
  }
  return sum;
};
