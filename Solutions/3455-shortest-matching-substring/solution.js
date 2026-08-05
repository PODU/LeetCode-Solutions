// p has exactly two '*', so p = A + '*' + B + '*' + C with A,B,C literal (possibly empty). A matching
// substring must start with A, contain B in the middle, and end with C, in order and non-overlapping
// find all start positions of A, B, C in s (KMP; empty pattern matches at every position). For each B
// starting at/after bpos+|B|; the candidate length is cEnd - aStart. Minimize. O((|s|) + |occB| log)
/**
 * @param {string} s
 * @param {string} p
 * @return {number}
 */
var shortestMatchingSubstring = function (s, p) {
  const n = s.length;
  const parts = p.split('*'); // exactly 3 pieces
  const A = parts[0], B = parts[1], C = parts[2];

  const occ = (pat) => {
    const m = pat.length;
    if (m === 0) { const a = new Array(n + 1); for (let i = 0; i <= n; i++) a[i] = i; return a; }
    const lps = new Int32Array(m);
    let k = 0;
    for (let i = 1; i < m; i++) { while (k > 0 && pat[i] !== pat[k]) k = lps[k - 1]; if (pat[i] === pat[k]) k++; lps[i] = k; }
    const res = [];
    k = 0;
    for (let i = 0; i < n; i++) { while (k > 0 && s[i] !== pat[k]) k = lps[k - 1]; if (s[i] === pat[k]) k++; if (k === m) { res.push(i - m + 1); k = lps[k - 1]; } }
    return res;
  };

  const occA = occ(A), occB = occ(B), occC = occ(C);
  if (occA.length === 0 || occB.length === 0 || occC.length === 0) return -1;
  const la = A.length, lb = B.length, lc = C.length;

  const upperA = (x) => { // largest occA <= x, else -1
    let lo = 0, hi = occA.length - 1, res = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (occA[mid] <= x) { res = occA[mid]; lo = mid + 1; } else hi = mid - 1; }
    return res;
  };
  const lowerC = (x) => { // smallest occC >= x, else -1
    let lo = 0, hi = occC.length - 1, res = -1;
    while (lo <= hi) { const mid = (lo + hi) >> 1; if (occC[mid] >= x) { res = occC[mid]; hi = mid - 1; } else lo = mid + 1; }
    return res;
  };

  let ans = Infinity;
  for (const bpos of occB) {
    const aStart = upperA(bpos - la);
    if (aStart === -1) continue;
    const cs = lowerC(bpos + lb);
    if (cs === -1) continue;
    const len = (cs + lc) - aStart;
    if (len < ans) ans = len;
  }
  return ans === Infinity ? -1 : ans;
};
