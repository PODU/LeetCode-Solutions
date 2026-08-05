// every computer i needs an already-unlocked j < i with complexity[j] < complexity[i]. If complexity[0]
// remaining n-1 computers may be unlocked in any order: (n-1)! ways. If some other computer has
/**
 * @param {number[]} complexity
 * @return {number}
 */
var countPermutations = function (complexity) {
  const MOD = 1000000007n;
  const n = complexity.length;
  for (let i = 1; i < n; i++) if (complexity[i] <= complexity[0]) return 0;
  let f = 1n;
  for (let i = 2; i <= n - 1; i++) f = (f * BigInt(i)) % MOD;
  return Number(f);
};
