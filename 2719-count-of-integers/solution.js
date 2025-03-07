// digit DP: F(bound) = # of x in [0, bound] with min_sum <= digitSum(x) <= max_sum
// answer = F(num2) - F(num1) + [num1 itself qualifies], all mod 1e9+7
/**
 * @param {string} num1
 * @param {string} num2
 * @param {number} min_sum
 * @param {number} max_sum
 * @return {number}
 */
var count = function (num1, num2, min_sum, max_sum) {
  const MOD = 1000000007;
  const F = (s) => {
    const digits = s.split('').map(Number);
    const L = digits.length;
    const memo = Array.from({ length: L }, () => new Array(max_sum + 1).fill(-1));
    const dfs = (pos, sum, tight) => {
      if (sum > max_sum) return 0;
      if (pos === L) return sum >= min_sum ? 1 : 0;
      if (!tight && memo[pos][sum] !== -1) return memo[pos][sum];
      const limit = tight ? digits[pos] : 9;
      let res = 0;
      for (let d = 0; d <= limit; d++) {
        res = (res + dfs(pos + 1, sum + d, tight && d === limit)) % MOD;
      }
      if (!tight) memo[pos][sum] = res;
      return res;
    };
    return dfs(0, 0, true);
  };
  const digitSum = (s) => s.split('').reduce((a, c) => a + (c.charCodeAt(0) - 48), 0);
  const s1 = digitSum(num1);
  const qualifies = s1 >= min_sum && s1 <= max_sum ? 1 : 0;
  return ((F(num2) - F(num1) + qualifies) % MOD + MOD) % MOD;
};
