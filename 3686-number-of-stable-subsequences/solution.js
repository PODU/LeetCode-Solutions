// A subsequence is unstable only if three consecutive (within the subsequence) elements share a parity. Track, per
// parity p, the number of stable subsequences ending with a trailing run of that parity of length 1 (dp[p][0]) or 2
// (dp[p][1]); a run of 3 is forbidden. Processing value with parity q, the new subsequences that include it are:
// - extend an opposite-parity ending, or start fresh -> a run of q length 1: add (dp[1-q][0] + dp[1-q][1] + 1)
// subsequences that skip the element keep their counts. The answer is the sum of all four states. O(n), mod 1e9+7
/**
 * @param {number[]} nums
 * @return {number}
 */
var countStableSubsequences = function (nums) {
  const MOD = 1000000007;
  // dp[parity][runLen-1]
  const dp = [[0, 0], [0, 0]];
  for (const v of nums) {
    const q = v & 1;
    const add1 = (dp[1 - q][0] + dp[1 - q][1] + 1) % MOD; // new run of length 1
    const add2 = dp[q][0]; // promote length-1 runs to length-2
    dp[q][1] = (dp[q][1] + add2) % MOD;
    dp[q][0] = (dp[q][0] + add1) % MOD;
  }
  let ans = 0;
  for (let p = 0; p < 2; p++) { ans = (ans + dp[p][0] + dp[p][1]) % MOD; }
  return ans;
};
