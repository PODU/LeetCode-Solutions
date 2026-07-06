// tree DP: per node (taken/not, residue mod k) counts; children convolve
// (taken child forbidden under taken parent). Subtract the empty subset
// O(n k^2)
/**
 * @param {number[]} parent
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var countValidSubsets = function (parent, nums, k) {
  const MOD = 1000000007;
  const n = parent.length;
  const children = Array.from({ length: n }, () => []);
  for (let i = 1; i < n; i++) children[parent[i]].push(i);
  // process nodes in reverse index order (parent[i] < i guarantees children first)
  const dp0 = [], dp1 = [];
  for (let i = 0; i < n; i++) { dp0.push(null); dp1.push(null); }
  const mulmod = (x, y) => {
    const hi = Math.floor(x / 32768), lo = x % 32768;
    return ((hi * y % MOD) * 32768 + lo * y) % MOD;
  };
  const mul = (a, b) => {
    const res = new Float64Array(k);
    for (let i = 0; i < k; i++) {
      if (a[i] === 0) continue;
      for (let j = 0; j < k; j++) {
        if (b[j] === 0) continue;
        const t = (i + j) % k;
        res[t] = (res[t] + mulmod(a[i], b[j])) % MOD;
      }
    }
    return res;
  };
  for (let u = n - 1; u >= 0; u--) {
    let d0 = new Float64Array(k);
    d0[0] = 1;
    let d1 = new Float64Array(k);
    d1[nums[u] % k] = 1;
    for (const c of children[u]) {
      const cAll = new Float64Array(k);
      for (let i = 0; i < k; i++) cAll[i] = (dp0[c][i] + dp1[c][i]) % MOD;
      d0 = mul(d0, cAll);
      d1 = mul(d1, dp0[c]);
    }
    dp0[u] = d0;
    dp1[u] = d1;
  }
  let ans = (dp0[0][0] + dp1[0][0] - 1) % MOD;
  return ((ans % MOD) + MOD) % MOD;
};
