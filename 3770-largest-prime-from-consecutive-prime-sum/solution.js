// sieve to n; accumulate prime prefix sums starting at 2; track the largest
// sum <= n that is itself prime. O(n log log n)
/**
 * @param {number} n
 * @return {number}
 */
var largestPrime = function (n) {
  if (n < 2) return 0;
  const comp = new Uint8Array(n + 1);
  const primes = [];
  for (let i = 2; i <= n; i++) {
    if (!comp[i]) {
      primes.push(i);
      for (let j = i * i; j <= n; j += i) comp[j] = 1;
    }
  }
  let sum = 0, best = 0;
  for (const p of primes) {
    sum += p;
    if (sum > n) break;
    if (sum >= 2 && !comp[sum]) best = sum;
  }
  return best;
};
