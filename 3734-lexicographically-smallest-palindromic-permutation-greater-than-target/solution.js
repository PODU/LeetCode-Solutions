// permutation of the half multiset strictly greater than A (longest matchable
// prefix greedy, as in problem 3720). O(26n)
/**
 * @param {string} s
 * @param {string} target
 * @return {string}
 */
var lexPalindromicPermutation = function (s, target) {
  const n = s.length;
  const cnt = new Int32Array(26);
  for (let i = 0; i < n; i++) cnt[s.charCodeAt(i) - 97]++;
  let mid = '';
  let oddCount = 0;
  for (let c = 0; c < 26; c++) {
    if (cnt[c] & 1) { oddCount++; mid = String.fromCharCode(97 + c); }
  }
  if (oddCount > (n & 1)) return '';
  const H = n >> 1;
  const h = new Int32Array(26);
  for (let c = 0; c < 26; c++) h[c] = cnt[c] >> 1;
  const A = target.slice(0, H);
  const rev = str => str.split('').reverse().join('');

  const ha = h.slice();
  let exact = true;
  for (let i = 0; i < H; i++) {
    const c = A.charCodeAt(i) - 97;
    if (ha[c] === 0) { exact = false; break; }
    ha[c]--;
  }
  if (exact) {
    for (let c = 0; c < 26; c++) if (ha[c] !== 0) { exact = false; break; }
  }
  if (exact && mid + rev(A) > target.slice(H)) return A + mid + rev(A);

  // candidate 2: smallest permutation w of h with w > A
  const w = smallestGreater(h.slice(), A, H);
  if (w === null) return '';
  return w + mid + rev(w);

  function smallestGreater(avail, tgt, len) {
    let best = -1, bestChar = -1;
    const work = avail.slice();
    for (let i = 0; i < len; i++) {
      const t = tgt.charCodeAt(i) - 97;
      for (let c = t + 1; c < 26; c++) {
        if (work[c] > 0) { best = i; bestChar = c; break; }
      }
      if (work[t] === 0) break;
      work[t]--;
    }
    if (best === -1) return null;
    const rem = avail.slice();
    for (let i = 0; i < best; i++) rem[tgt.charCodeAt(i) - 97]--;
    rem[bestChar]--;
    let res = tgt.slice(0, best) + String.fromCharCode(97 + bestChar);
    for (let c = 0; c < 26; c++) if (rem[c] > 0) res += String.fromCharCode(97 + c).repeat(rem[c]);
    return res;
  }
};
