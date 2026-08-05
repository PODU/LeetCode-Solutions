// start q with s[i..] a subsequence of t[q..] (greedy from the right)
// pre[i]+1 <= R[i+1]. Also accept a direct subsequence. O(n)
/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var canMakeSubsequence = function (s, t) {
  const n = s.length, m = t.length;
  const pre = new Int32Array(n + 1).fill(-1);
  pre[0] = 0;
  let p = 0;
  for (let i = 0; i < n; i++) {
    while (p < m && t[p] !== s[i]) p++;
    if (p >= m) break;
    p++;
    pre[i + 1] = p;
  }
  if (pre[n] !== -1) return true; // already a subsequence
  // R[i]: largest q such that s[i..] subseq of t[q..]; R[n] = m
  const R = new Int32Array(n + 1).fill(-1);
  R[n] = m;
  let q = m - 1;
  for (let i = n - 1; i >= 0; i--) {
    while (q >= 0 && t[q] !== s[i]) q--;
    if (q < 0) break;
    R[i] = q;
    q--;
  }
  for (let i = 0; i < n; i++) {
    if (pre[i] === -1) break;
    if (pre[i] >= m) continue; // no char left to consume as replacement
    if (i === n - 1) {
      if (pre[i] < m) return true;
    } else if (R[i + 1] !== -1 && pre[i] + 1 <= R[i + 1]) {
      return true;
    }
  }
  return false;
};
