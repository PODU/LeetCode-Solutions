// pal[i][j] table + mm[i][j] = outermost mismatching pair (walk inward while
// middle char keeps it one) or the single mismatch resolves by dropping one
// end. O(n^2), n <= 2500
/**
 * @param {string} s
 * @return {number}
 */
var almostPalindromic = function (s) {
  const n = s.length;
  const pal = new Uint8Array(n * n);
  const mm = new Int32Array(n * n).fill(-2); // -2 unused
  // by increasing length
  for (let i = 0; i < n; i++) { pal[i * n + i] = 1; mm[i * n + i] = -1; }
  for (let len = 2; len <= n; len++) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      if (s[i] === s[j]) {
        const inner = len <= 3 ? 1 : pal[(i + 1) * n + (j - 1)];
        pal[i * n + j] = inner;
        mm[i * n + j] = len <= 3 ? -1 : mm[(i + 1) * n + (j - 1)];
      } else {
        pal[i * n + j] = 0;
        mm[i * n + j] = i * n + j;
      }
    }
  }
  for (let len = n; len >= 2; len--) {
    for (let i = 0; i + len - 1 < n; i++) {
      const j = i + len - 1;
      const m = mm[i * n + j];
      if (m === -1) return len; // full palindrome, len >= 2
      const l = Math.floor(m / n), r = m % n;
      if ((l + 1 <= r && pal[(l + 1) * n + r]) || (l <= r - 1 && pal[l * n + (r - 1)])) return len;
    }
  }
  return 2; // any length-2 substring works (remove one char -> single char)
};
