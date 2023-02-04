/**
 * @param {number[]} arr
 * @return {number}
 */
var numFactoredBinaryTrees = function(arr) {
  const MOD = 1000000007n;
  arr.sort((a, b) => a - b);

  const index = new Map();
  for (let i = 0; i < arr.length; i++) index.set(arr[i], i);

  const dp = new Array(arr.length).fill(1n);
  let total = 0n;

  for (let i = 0; i < arr.length; i++) {
    const v = arr[i];
    for (let j = 0; j < i; j++) {
      const f = arr[j];
      if (v % f === 0) {
        const other = v / f;
        if (index.has(other)) {
          dp[i] = (dp[i] + dp[j] * dp[index.get(other)]) % MOD;
        }
      }
    }
    total = (total + dp[i]) % MOD;
  }

  return Number(total % MOD);
};
