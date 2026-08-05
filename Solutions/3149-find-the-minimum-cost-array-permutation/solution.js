// minimize sum |perm[i] - nums[perm[(i+1)%n]]| over a cyclic permutation, and
// return the lexicographically smallest optimal one. The cyclic score is rotation
// invariant, so fixing perm[0]=0 yields the lex-smallest start. Bitmask DP (TSP):
// `last`, closing back to 0. Then greedily reconstruct, at each step choosing the
// smallest next city that preserves the optimal cost. O(2^n * n^2), n <= 14
/**
 * @param {number[]} nums
 * @return {number[]}
 */
var findPermutation = function (nums) {
  const n = nums.length, FULL = (1 << n) - 1;
  // g[mask][last]; store in a flat Int32Array of size (1<<n)*n
  const g = new Array(1 << n);
  for (let mask = 0; mask <= FULL; mask++) g[mask] = new Array(n).fill(Infinity);
  for (let last = 0; last < n; last++) g[FULL][last] = Math.abs(last - nums[0]);
  for (let mask = FULL - 1; mask >= 1; mask--) {
    for (let last = 0; last < n; last++) {
      if (!(mask & (1 << last))) continue;
      let best = Infinity;
      for (let j = 0; j < n; j++) if (!(mask & (1 << j))) {
        const c = Math.abs(last - nums[j]) + g[mask | (1 << j)][j];
        if (c < best) best = c;
      }
      g[mask][last] = best;
    }
  }
  // reconstruct starting from perm[0] = 0
  const perm = [0];
  let mask = 1, last = 0;
  while (mask !== FULL) {
    for (let j = 0; j < n; j++) if (!(mask & (1 << j))) {
      if (Math.abs(last - nums[j]) + g[mask | (1 << j)][j] === g[mask][last]) {
        perm.push(j); mask |= (1 << j); last = j; break;
      }
    }
  }
  return perm;
};
