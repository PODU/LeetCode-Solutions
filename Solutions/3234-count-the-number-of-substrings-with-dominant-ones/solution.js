// count substrings where ones >= zeros^2. Since zeros^2 <= n, the zero count is
// O(sqrt(n)). For each left index, the substring's zeros are a contiguous block in
// the zero-position list. For zero count z, the ends r keeping exactly z zeros lie
// between consecutive zeros; within that, ones = (len - z) >= z^2 forces
// r >= l + z^2 + z - 1. Count valid r over z. O(n * sqrt(n))
/**
 * @param {string} s
 * @return {number}
 */
var numberOfSubstrings = function (s) {
  const n = s.length;
  const Z = [];
  for (let i = 0; i < n; i++) if (s[i] === '0') Z.push(i);
  const m = Z.length;
  let ans = 0, fi = 0;
  for (let l = 0; l < n; l++) {
    while (fi < m && Z[fi] < l) fi++;
    // z = 0: no zeros, all-ones substrings from l
    const z0hi = fi < m ? Z[fi] - 1 : n - 1;
    if (z0hi >= l) ans += z0hi - l + 1;
    for (let z = 1; z * z <= n && fi + z - 1 < m; z++) {
      const lo = Z[fi + z - 1];
      const hi = fi + z < m ? Z[fi + z] - 1 : n - 1;
      const need = l + z * z + z - 1; // r must satisfy ones = len - z >= z^2
      const start = Math.max(lo, need);
      if (start <= hi) ans += hi - start + 1;
    }
  }
  return ans;
};
