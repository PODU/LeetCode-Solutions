// count binary arrays with `zero` 0s and `one` 1s where no run exceeds `limit`
// dp0[i][j]/dp1[i][j] = arrays using i zeros, j ones ending in 0 / 1. Appending a
// value extends the previous ending; subtract the cases whose final run would
// mod 1e9+7
/**
 * @param {number} zero
 * @param {number} one
 * @param {number} limit
 * @return {number}
 */
var numberOfStableArrays = function (zero, one, limit) {
  const M = 1000000007;
  const dp0 = Array.from({ length: zero + 1 }, () => new Array(one + 1).fill(0));
  const dp1 = Array.from({ length: zero + 1 }, () => new Array(one + 1).fill(0));
  for (let i = 1; i <= Math.min(limit, zero); i++) dp0[i][0] = 1;
  for (let j = 1; j <= Math.min(limit, one); j++) dp1[0][j] = 1;
  for (let i = 1; i <= zero; i++) for (let j = 1; j <= one; j++) {
    dp0[i][j] = (dp0[i - 1][j] + dp1[i - 1][j] - (i - limit - 1 >= 0 ? dp1[i - limit - 1][j] : 0) + M) % M;
    dp1[i][j] = (dp1[i][j - 1] + dp0[i][j - 1] - (j - limit - 1 >= 0 ? dp0[i][j - limit - 1] : 0) + M) % M;
  }
  return (dp0[zero][one] + dp1[zero][one]) % M;
};
