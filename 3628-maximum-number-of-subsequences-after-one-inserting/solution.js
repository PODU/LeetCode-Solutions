// inserting one letter adds at most: an 'L' at the very front adds every existing C-before-T pair; a 'T'
// at the very end adds every existing L-before-C pair; a 'C' at the best gap adds (#L before gap)*(#T after
/**
 * @param {string} s
 * @return {number}
 */
var numOfSubsequences = function (s) {
  const n = s.length;
  const prefL = new Float64Array(n + 1);
  for (let i = 0; i < n; i++) prefL[i + 1] = prefL[i] + (s[i] === 'L' ? 1 : 0);
  const sufT = new Float64Array(n + 1);
  for (let i = n - 1; i >= 0; i--) sufT[i] = sufT[i + 1] + (s[i] === 'T' ? 1 : 0);

  let base = 0, ctGain = 0, lcGain = 0;
  for (let j = 0; j < n; j++) {
    if (s[j] === 'C') {
      const lb = prefL[j], ta = sufT[j + 1];
      base += lb * ta;
      ctGain += ta; // insert 'L' at front: each C gains a new L before it
      lcGain += lb; // insert 'T' at end: each C gains a new T after it
    }
  }
  let cGain = 0;
  for (let g = 0; g <= n; g++) { const v = prefL[g] * sufT[g]; if (v > cGain) cGain = v; }
  return base + Math.max(0, ctGain, lcGain, cGain);
};
