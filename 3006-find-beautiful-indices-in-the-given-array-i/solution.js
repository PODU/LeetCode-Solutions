// some b-match lies in [i-k, i+k]; binary search the sorted b-match list. O(n)
/**
 * @param {string} s @param {string} a @param {string} b @param {number} k
 * @return {number[]}
 */
var beautifulIndices = function (s, a, b, k) {
  const kmp = (text, pat) => {
    const m = pat.length, lps = new Int32Array(m);
    for (let i = 1, len = 0; i < m;) {
      if (pat[i] === pat[len]) lps[i++] = ++len;
      else if (len) len = lps[len - 1];
      else lps[i++] = 0;
    }
    const res = [];
    for (let i = 0, j = 0; i < text.length;) {
      if (text[i] === pat[j]) { i++; j++; if (j === m) { res.push(i - m); j = lps[j - 1]; } }
      else if (j) j = lps[j - 1];
      else i++;
    }
    return res;
  };
  const A = kmp(s, a), B = kmp(s, b);
  if (!B.length) return [];
  const res = [];
  for (const i of A) {
    // find b-match in [i-k, i+k]
    let lo = 0, hi = B.length - 1, pos = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (B[mid] >= i - k) { pos = mid; hi = mid - 1; } else lo = mid + 1; }
    if (pos !== -1 && B[pos] <= i + k) res.push(i);
  }
  return res;
};
