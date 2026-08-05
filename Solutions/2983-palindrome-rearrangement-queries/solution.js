// let a = first half, b = reversed second half (both length m). Query gives a
// free range in a and one in b (b-range mapped through the reversal). Palindrome
// <=> a can be made equal to b. Check with prefix mismatch counts + prefix char
// counts: outside both ranges chars must already match; fixed parts inside one
/**
 * @param {string} s
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var canMakePalindromeQueries = function (s, queries) {
  const n = s.length, m = n >> 1;
  const A = s.slice(0, m);
  const B = s.slice(m).split('').reverse().join('');
  const mism = new Int32Array(m + 1);
  for (let i = 0; i < m; i++) mism[i + 1] = mism[i] + (A[i] !== B[i] ? 1 : 0);
  const cA = new Int32Array((m + 1) * 26);
  const cB = new Int32Array((m + 1) * 26);
  for (let i = 0; i < m; i++) {
    for (let c = 0; c < 26; c++) {
      cA[(i + 1) * 26 + c] = cA[i * 26 + c];
      cB[(i + 1) * 26 + c] = cB[i * 26 + c];
    }
    cA[(i + 1) * 26 + (A.charCodeAt(i) - 97)]++;
    cB[(i + 1) * 26 + (B.charCodeAt(i) - 97)]++;
  }
  const cnt = (arr, l, r, out) => { // [l, r] inclusive
    for (let c = 0; c < 26; c++) out[c] = arr[(r + 1) * 26 + c] - arr[l * 26 + c];
  };
  const x = new Int32Array(26), y = new Int32Array(26), t = new Int32Array(26);
  // check with a's free range [l1,r1], b's free range [l2,r2], l1 <= l2
  const check = (arrA, arrB, l1, r1, l2, r2) => {
    if (mism[l1] !== 0) return false; // prefix must match
    const hi = Math.max(r1, r2);
    if (mism[m] - mism[hi + 1] !== 0) return false; // suffix must match
    if (r1 < l2 - 1) {
      // other's fixed content
      if (mism[l2] - mism[r1 + 1] !== 0) return false;
      cnt(arrA, l1, r1, x); cnt(arrB, l1, r1, y);
      for (let c = 0; c < 26; c++) if (x[c] !== y[c]) return false;
      cnt(arrA, l2, r2, x); cnt(arrB, l2, r2, y);
      for (let c = 0; c < 26; c++) if (x[c] !== y[c]) return false;
      return true;
    }
    cnt(arrA, l1, r1, x);
    cnt(arrB, l2, r2, y);
    // B fixed inside A's free zone: [l1, l2)
    if (l2 > l1) {
      cnt(arrB, l1, l2 - 1, t);
      for (let c = 0; c < 26; c++) { x[c] -= t[c]; if (x[c] < 0) return false; }
    }
    // beyond overlaps
    if (r2 > r1) {
      cnt(arrA, r1 + 1, r2, t);
      for (let c = 0; c < 26; c++) { y[c] -= t[c]; if (y[c] < 0) return false; }
    } else if (r1 > r2) {
      // B fixed in (r2, r1]
      cnt(arrB, r2 + 1, r1, t);
      for (let c = 0; c < 26; c++) { x[c] -= t[c]; if (x[c] < 0) return false; }
    }
    for (let c = 0; c < 26; c++) if (x[c] !== y[c]) return false;
    return true;
  };
  const res = [];
  for (const [a1, b1, c1, d1] of queries) {
    // map second-half range [c1, d1] into B coordinates
    const l2 = n - 1 - d1, r2 = n - 1 - c1;
    let ok;
    if (a1 <= l2) ok = check(cA, cB, a1, b1, l2, r2);
    else ok = check(cB, cA, l2, r2, a1, b1);
    res.push(ok);
  }
  return res;
};
