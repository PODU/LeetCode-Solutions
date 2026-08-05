// starting at i you absorb energy[i], energy[i+k], ... Suffix DP along steps of k:
// dp[i] = energy[i] + dp[i+k]; answer is the max dp[i]. O(n)
/**
 * @param {number[]} energy
 * @param {number} k
 * @return {number}
 */
var maximumEnergy = function (energy, k) {
  const n = energy.length;
  const dp = new Array(n);
  let best = -Infinity;
  for (let i = n - 1; i >= 0; i--) {
    dp[i] = energy[i] + (i + k < n ? dp[i + k] : 0);
    if (dp[i] > best) best = dp[i];
  }
  return best;
};
