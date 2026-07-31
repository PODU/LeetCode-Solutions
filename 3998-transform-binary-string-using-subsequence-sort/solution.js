// sorting a subsequence only moves 0s left / 1s right, and adjacent "10"->"01"
// is a valid op, so t is reachable iff ones(t) == ones(s) and every prefix has
// prefix1(t) <= prefix1(s). With '?', the minimal-prefix assignment turns the
// rightmost D = ones(s) - fixedOnes(t) '?'s into 1s; check that. O(n) per str
/**
 * @param {string} s
 * @param {string[]} strs
 * @return {boolean[]}
 */
var transformStr = function (s, strs) {
  const n = s.length;
  const pre = new Int32Array(n + 1);
  for (let i = 0; i < n; i++) pre[i + 1] = pre[i] + (s.charCodeAt(i) === 49 ? 1 : 0);
  const total = pre[n];
  const ans = [];
  for (const t of strs) {
    let fixedOnes = 0, qCount = 0;
    for (let i = 0; i < n; i++) {
      const c = t.charCodeAt(i);
      if (c === 49) fixedOnes++;
      else if (c === 63) qCount++;
    }
    const D = total - fixedOnes;
    if (D < 0 || D > qCount) { ans.push(false); continue; }
    let ok = true;
    let ones = 0;
    let qSuffix = qCount; // '?'s at position >= i (including i when t[i] === '?')
    for (let i = 0; i < n; i++) {
      const c = t.charCodeAt(i);
      if (c === 49) ones++;
      else if (c === 63) {
        if (qSuffix <= D) ones++; // among the rightmost D '?'s
        qSuffix--;
      }
      if (ones > pre[i + 1]) { ok = false; break; }
    }
    ans.push(ok);
  }
  return ans;
};
