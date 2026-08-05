// make every present letter occur exactly T times using delete/insert (cost 1) and increment c->c+1
// (cost 1, no 'z'->'a'). Pick, for each letter, a final count of 0 (deleted) or T. Ignoring
// increments the base cost is sum |f[c] - final[c]|. An increment turns "delete one surplus of c-1
// flow is single-hop (a multi-hop increment costs the same as delete+insert). So the saving on the
// adjacent pair (c-1, c) is min(surplus of c-1, shortfall of c), and these pairs are independent
// minimize base - savings by a DP whose only state is the previous letter's choice (0 or T):
// g[c][b] = |f[c]-b| + min over b' of ( g[c-1][b'] - min(surplus_{c-1}(b'), shortfall_c(b)) )
// O(26) per T, so scanning every T in [1, maxFreq] (plus T = 0 = delete all) is O(26 * maxFreq)
/**
 * @param {string} s
 * @return {number}
 */
var makeStringGood = function (s) {
  const f = new Array(26).fill(0);
  for (let i = 0; i < s.length; i++) f[s.charCodeAt(i) - 97]++;
  let maxF = 0; for (const v of f) if (v > maxF) maxF = v;
  const n = s.length;
  let ans = n; // T = 0: delete everything
  for (let T = 1; T <= maxF; T++) {
    let g0 = f[0]; // final[0] = 0
    let g1 = Math.abs(f[0] - T); // final[0] = T
    for (let c = 1; c < 26; c++) {
      const fc = f[c];
      const fp = f[c - 1];
      const exPrev0 = fp; // surplus of c-1 when final=0
      const exPrevT = fp > T ? fp - T : 0; // surplus of c-1 when final=T
      const defcT = T > fc ? T - fc : 0; // shortfall of c when final=T (final=0 has 0 shortfall)
      // final[c] = 0: shortfall 0, so no saving on this pair
      const ng0 = fc + Math.min(g0, g1);
      // final[c] = T: saving = min(surplus_{c-1}, defcT)
      const s0 = defcT < exPrev0 ? defcT : exPrev0;
      const s1 = defcT < exPrevT ? defcT : exPrevT;
      const ng1 = Math.abs(fc - T) + Math.min(g0 - s0, g1 - s1);
      g0 = ng0; g1 = ng1;
    }
    const cost = g0 < g1 ? g0 : g1;
    if (cost < ans) ans = cost;
  }
  return ans;
};
