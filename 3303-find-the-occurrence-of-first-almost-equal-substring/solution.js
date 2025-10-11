// A window s[i..i+m-1] is almost equal to pattern (<= 1 mismatch) iff the length of the
// unmatched middle position). Compute, for each window start i:
// fwd[i] = LCP(s[i..], pattern)              via the Z-function of pattern + sep + s
// bck[i] = common suffix of s[i..i+m-1] and pattern, via the Z-function of the reversed
// strings
/**
 * @param {string} s
 * @param {string} pattern
 * @return {number}
 */
var minStartingIndex = function (s, pattern) {
  const n = s.length, m = pattern.length;
  if (m > n) return -1;

  const zfun = (str) => {
    const L = str.length;
    const z = new Int32Array(L);
    let l = 0, r = 0;
    for (let i = 1; i < L; i++) {
      if (i < r) z[i] = Math.min(r - i, z[i - l]);
      while (i + z[i] < L && str.charCodeAt(z[i]) === str.charCodeAt(i + z[i])) z[i]++;
      if (i + z[i] > r) { l = i; r = i + z[i]; }
    }
    return z;
  };

  // forward: LCP(s[i..], pattern)
  const zf = zfun(pattern + '\x00' + s);
  const offF = m + 1;
  const fwd = new Int32Array(n);
  for (let i = 0; i < n; i++) { let v = zf[offF + i]; if (v > m) v = m; fwd[i] = v; }

  const rp = pattern.split('').reverse().join('');
  const rs = s.split('').reverse().join('');
  const zb = zfun(rp + '\x00' + rs);
  const offB = m + 1;
  const bck = new Int32Array(n);
  for (let i = 0; i < n; i++) { let v = zb[offB + i]; if (v > m) v = m; bck[i] = v; }

  for (let i = 0; i + m - 1 < n; i++) {
    const b = bck[n - m - i];
    if (fwd[i] + b >= m - 1) return i;
  }
  return -1;
};
