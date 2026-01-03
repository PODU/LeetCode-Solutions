// pick a contiguous A from s and contiguous B from t; the concatenation A+B is a palindrome. Match A
// (g[i][j] = s[i]==t[j] ? 1+g[i+1][j-1] : 0). After m matched pairs the middle is either a palindromic
// substring of s starting at i+m, or a palindromic substring of t ending at j-m. Answer = max over
// i,j of 2m + max(palStartS[i+m], palEndT[j-m]). O(|s|*|t| + |s|^2 + |t|^2)
/**
 * @param {string} s
 * @param {string} t
 * @return {number}
 */
var longestPalindrome = function (s, t) {
  const ns = s.length, nt = t.length;
  const S = new Int8Array(ns), T = new Int8Array(nt);
  for (let i = 0; i < ns; i++) S[i] = s.charCodeAt(i);
  for (let j = 0; j < nt; j++) T[j] = t.charCodeAt(j);

  const palStartS = new Int32Array(ns);
  {
    const isPal = new Uint8Array(ns * ns);
    for (let i = ns - 1; i >= 0; i--) {
      for (let j = i; j < ns; j++) {
        if (S[i] === S[j] && (j - i < 2 || isPal[(i + 1) * ns + (j - 1)])) {
          isPal[i * ns + j] = 1;
          if (j - i + 1 > palStartS[i]) palStartS[i] = j - i + 1;
        }
      }
    }
  }
  const palEndT = new Int32Array(nt);
  {
    const isPal = new Uint8Array(nt * nt);
    for (let i = nt - 1; i >= 0; i--) {
      for (let j = i; j < nt; j++) {
        if (T[i] === T[j] && (j - i < 2 || isPal[(i + 1) * nt + (j - 1)])) {
          isPal[i * nt + j] = 1;
          if (j - i + 1 > palEndT[j]) palEndT[j] = j - i + 1;
        }
      }
    }
  }

  // g[i][j]
  const g = new Int32Array((ns + 1) * nt);
  let ans = 0;
  for (let i = 0; i < ns; i++) if (palStartS[i] > ans) ans = palStartS[i];
  for (let j = 0; j < nt; j++) if (palEndT[j] > ans) ans = palEndT[j];
  for (let i = ns - 1; i >= 0; i--) {
    for (let j = 0; j < nt; j++) {
      let m;
      if (S[i] === T[j]) m = 1 + (j - 1 >= 0 ? g[(i + 1) * nt + (j - 1)] : 0);
      else m = 0;
      g[i * nt + j] = m;
      if (m > 0) {
        const midS = (i + m <= ns - 1) ? palStartS[i + m] : 0;
        const midT = (j - m >= 0) ? palEndT[j - m] : 0;
        const cand = 2 * m + Math.max(midS, midT);
        if (cand > ans) ans = cand;
      }
    }
  }
  return ans;
};
