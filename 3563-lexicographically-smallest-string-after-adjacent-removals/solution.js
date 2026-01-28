// O(n^3) for canEmpty plus O(n^2) string comparisons
/**
 * @param {string} s
 * @return {string}
 */
var lexicographicallySmallestString = function (s) {
  const n = s.length;
  const code = new Int32Array(n);
  for (let i = 0; i < n; i++) code[i] = s.charCodeAt(i) - 97;
  const consec = (a, b) => { const d = Math.abs(a - b); return d === 1 || d === 25; };
  // canEmpty[i][j]; use i>j => true handled inline
  const canEmpty = Array.from({ length: n }, () => new Uint8Array(n));
  const empt = (a, b) => (a > b ? true : canEmpty[a][b] === 1);
  for (let len = 2; len <= n; len += 2) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      let ok = false;
      for (let k = i + 1; k <= j; k += 2) {
        if (consec(code[i], code[k]) && empt(i + 1, k - 1) && empt(k + 1, j)) { ok = true; break; }
      }
      if (ok) canEmpty[i][j] = 1;
    }
  }
  const g = new Array(n + 1);
  g[n] = '';
  for (let i = n - 1; i >= 0; i--) {
    let best = s[i] + g[i + 1]; // keep char i
    for (let j = i + 1; j < n; j += 2) { // block [i..j] must have even length
      if (canEmpty[i][j] && g[j + 1] < best) best = g[j + 1];
    }
    g[i] = best;
  }
  return g[0];
};
