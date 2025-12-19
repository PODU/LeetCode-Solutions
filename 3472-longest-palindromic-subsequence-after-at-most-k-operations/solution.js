// operations left. Either drop s[i], drop s[j], or match them at circular alphabet cost
// min(|a-b|, 26-|a-b|); if that cost <= rem, take 2 + inner. Memoized over (i, j, rem). O(n^2 * k)
/**
 * @param {string} s
 * @param {number} k
 * @return {number}
 */
var longestPalindromicSubsequence = function (s, k) {
  const n = s.length;
  const c = new Int8Array(n);
  for (let i = 0; i < n; i++) c[i] = s.charCodeAt(i) - 97;
  const K = k + 1;
  const memo = new Int16Array(n * n * K).fill(-1);
  const idx = (i, j, r) => (i * n + j) * K + r;
  const f = (i, j, r) => {
    if (i > j) return 0;
    if (i === j) return 1;
    const key = idx(i, j, r);
    if (memo[key] !== -1) return memo[key];
    let best = f(i + 1, j, r);
    const t = f(i, j - 1, r); if (t > best) best = t;
    let d = Math.abs(c[i] - c[j]); if (26 - d < d) d = 26 - d;
    if (d <= r) { const u = 2 + f(i + 1, j - 1, r - d); if (u > best) best = u; }
    memo[key] = best;
    return best;
  };
  return f(0, n - 1, k);
};
