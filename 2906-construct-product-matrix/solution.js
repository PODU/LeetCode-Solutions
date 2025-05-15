// flattened prefix/suffix products mod 12345 (mod is not prime, so no inverses —
// classic two-pass product-except-self). O(n*m)
/**
 * @param {number[][]} grid
 * @return {number[][]}
 */
var constructProductMatrix = function (grid) {
  const MOD = 12345;
  const n = grid.length, m = grid[0].length;
  const total = n * m;
  const res = Array.from({ length: n }, () => new Array(m).fill(0));
  let pre = 1;
  for (let idx = 0; idx < total; idx++) {
    const r = Math.floor(idx / m), c = idx % m;
    res[r][c] = pre;
    pre = (pre * (grid[r][c] % MOD)) % MOD;
  }
  let suf = 1;
  for (let idx = total - 1; idx >= 0; idx--) {
    const r = Math.floor(idx / m), c = idx % m;
    res[r][c] = (res[r][c] * suf) % MOD;
    suf = (suf * (grid[r][c] % MOD)) % MOD;
  }
  return res;
};
