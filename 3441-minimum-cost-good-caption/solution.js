// A good caption is a concatenation of runs, each of length >= 3, of a single letter. Changing a
// character costs its alphabet distance. DP over positions with state (letter r of the current run,
// run-length bucket L in {1,2,>=3}). f[p][r][L] = min cost to fix suffix p.. given we are inside a
// run of letter r whose length so far is L. At p we may continue the run (letter r) or, only if
// lexicographically smallest optimum greedily: at each position take the smallest feasible letter,
// hurts lexicographically). O(n * 26) time. Returns "" when n < 3
/**
 * @param {string} caption
 * @return {string}
 */
var minCostGoodCaption = function (caption) {
  const n = caption.length;
  if (n < 3) return "";
  const s = new Int32Array(n);
  for (let i = 0; i < n; i++) s[i] = caption.charCodeAt(i) - 97;
  const INF = Infinity;
  // f index: (p*26 + r)*3 + L, L in {0:len1, 1:len2, 2:len>=3}
  const f = new Float64Array((n + 1) * 26 * 3);
  const at = (p, r, l) => (p * 26 + r) * 3 + l;
  // p == n
  for (let r = 0; r < 26; r++) {
    f[at(n, r, 0)] = INF; f[at(n, r, 1)] = INF; f[at(n, r, 2)] = 0;
  }
  // newRunMin[p] = min over c of |s[p]-c| + f[p+1][c][0]  (cost to start a fresh run at p)
  const newRunMin = new Float64Array(n);
  for (let p = n - 1; p >= 0; p--) {
    let nrm = INF;
    for (let c = 0; c < 26; c++) {
      const v = Math.abs(s[p] - c) + f[at(p + 1, c, 0)];
      if (v < nrm) nrm = v;
    }
    newRunMin[p] = nrm;
    for (let r = 0; r < 26; r++) {
      const cost = Math.abs(s[p] - r);
      // L = 0 (len1): continue only
      f[at(p, r, 0)] = cost + f[at(p + 1, r, 1)];
      // L = 1 (len2): continue only
      f[at(p, r, 1)] = cost + f[at(p + 1, r, 2)];
      const cont = cost + f[at(p + 1, r, 2)];
      f[at(p, r, 2)] = Math.min(cont, nrm);
    }
  }

  const res = new Uint8Array(n);
  const total = newRunMin[0];
  let r = -1;
  {
    let bc = -1;
    for (let c = 0; c < 26; c++) {
      if (Math.abs(s[0] - c) + f[at(1, c, 0)] === total) { bc = c; break; }
    }
    r = bc; res[0] = bc;
  }
  let L = 0; // current run length bucket at position 1 (run has length 1 so far)
  for (let p = 1; p < n; p++) {
    const target = f[at(p, r, L)];
    const cost = Math.abs(s[p] - r);
    const contL = L < 2 ? L + 1 : 2;
    let bestChar = 27, bestNewL = -1, bestNextR = -1;
    // continue with letter r
    if (cost + f[at(p + 1, r, contL)] === target) { bestChar = r; bestNewL = contL; bestNextR = r; }
    // start new run (only allowed if current bucket is >=3)
    if (L === 2) {
      for (let c = 0; c < 26; c++) {
        if (Math.abs(s[p] - c) + f[at(p + 1, c, 0)] === target) {
          if (c < bestChar) { bestChar = c; bestNewL = 0; bestNextR = c; }
          else if (c === bestChar) { /* continue (larger L) already preferred */ }
          break; // smallest c found
        }
      }
    }
    res[p] = bestChar;
    r = bestNextR; L = bestNewL;
  }

  let out = '';
  for (let p = 0; p < n; p++) out += String.fromCharCode(97 + res[p]);
  return out;
};
