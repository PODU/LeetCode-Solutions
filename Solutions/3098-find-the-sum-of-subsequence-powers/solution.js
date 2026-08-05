// sort nums; for a sorted subsequence the power (min |pair diff|) equals the min
// of adjacent chosen gaps. DP over (index i, remaining picks, previous chosen
// index, running min gap): skip or pick nums[i], updating the running min with
// nums[i]-nums[prev]. When 0 picks remain the accumulated min gap is that
// subsequence's power. Memoized. n <= 50. Mod 1e9+7
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var sumOfPowers = function (nums, k) {
  const MOD = 1000000007;
  nums.sort((a, b) => a - b);
  const n = nums.length;
  const memo = new Map();
  const solve = (i, rem, prev, mn) => {
    if (rem === 0) return mn % MOD;
    if (i >= n || n - i < rem) return 0;
    const key = i * 4000000 + rem * 60000 + (prev + 1) * 1000 + '#' + mn;
    const c = memo.get(key);
    if (c !== undefined) return c;
    let res = solve(i + 1, rem, prev, mn);
    const nm = prev < 0 ? mn : Math.min(mn, nums[i] - nums[prev]);
    res = (res + solve(i + 1, rem - 1, i, nm)) % MOD;
    memo.set(key, res);
    return res;
  };
  return solve(0, k, -1, Infinity);
};
