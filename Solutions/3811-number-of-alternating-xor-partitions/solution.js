/**
 * @param {number[]} nums
 * @param {number} target1
 * @param {number} target2
 * @return {number}
 */
var alternatingXOR = function (nums, target1, target2) {
  const MOD = 1000000007;
  const c = [0, target1, target1 ^ target2, target2];
  const W = [1, 0, 0, 0];
  const n = nums.length;
  let P = 0;
  let ansAtEnd = 0;
  for (let i = 1; i <= n; i++) {
    P ^= nums[i - 1];
    const ways = [0, 0, 0, 0];
    for (let r = 0; r < 4; r++) {
      const nr = (r + 1) & 3;
      if (c[nr] === P) ways[nr] = (ways[nr] + W[r]) % MOD;
    }
    if (i === n) {
      for (let r = 0; r < 4; r++) ansAtEnd = (ansAtEnd + ways[r]) % MOD;
    } else {
      for (let r = 0; r < 4; r++) W[r] = (W[r] + ways[r]) % MOD;
    }
  }
  return ansAtEnd;
};
