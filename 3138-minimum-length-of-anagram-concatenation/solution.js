// s is a concatenation of anagrams of some t. |t| must divide |s|, and every
// length-|t| block must share the same character multiset. Try divisors L
// ascending and return the first that works. O(n * d(n) * 26)
/**
 * @param {string} s
 * @return {number}
 */
var minAnagramLength = function (s) {
  const n = s.length;
  const freqOf = (a, b) => { const f = new Array(26).fill(0); for (let i = a; i < b; i++) f[s.charCodeAt(i) - 97]++; return f; };
  for (let L = 1; L <= n; L++) {
    if (n % L !== 0) continue;
    const base = freqOf(0, L);
    let ok = true;
    for (let start = L; start < n && ok; start += L) {
      const f = freqOf(start, start + L);
      for (let c = 0; c < 26; c++) if (f[c] !== base[c]) { ok = false; break; }
    }
    if (ok) return L;
  }
  return n;
};
