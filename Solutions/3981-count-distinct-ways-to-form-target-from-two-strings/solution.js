// dp[t][i][j] = ways to form target[t..] with word1 usable from i, word2
// from j; per t build suffix accumulators G1/G2 so each target char sums
// over all matching next indices in O(1) per cell. Subtract the
// single-string embedding counts (need >= 1 char from both). O(T*W1*W2)
/**
 * @param {string} word1
 * @param {string} word2
 * @param {string} target
 * @return {number}
 */
var interleaveCharacters = function (word1, word2, target) {
  const MOD = 1000000007;
  const n1 = word1.length, n2 = word2.length, T = target.length;
  const W = n2 + 1;
  // dpNext[i*W+j] = dp[t+1][i][j]
  let dpNext = new Float64Array((n1 + 1) * W).fill(1); // t == T: 1 way
  const G1 = new Float64Array((n1 + 1) * W);
  const G2 = new Float64Array((n1 + 1) * W);
  for (let t = T - 1; t >= 0; t--) {
    const ch = target.charCodeAt(t);
    // G1[i][j] = sum over p>=i, word1[p]==ch of dpNext[p+1][j]
    for (let j = 0; j <= n2; j++) {
      let acc = 0;
      for (let i = n1 - 1; i >= 0; i--) {
        if (word1.charCodeAt(i) === ch) acc = (acc + dpNext[(i + 1) * W + j]) % MOD;
        G1[i * W + j] = acc;
      }
      G1[n1 * W + j] = 0;
    }
    // G2[i][j] = sum over q>=j, word2[q]==ch of dpNext[i][q+1]
    for (let i = 0; i <= n1; i++) {
      let acc = 0;
      const base = i * W;
      for (let j = n2 - 1; j >= 0; j--) {
        if (word2.charCodeAt(j) === ch) acc = (acc + dpNext[base + j + 1]) % MOD;
        G2[base + j] = acc;
      }
      G2[base + n2] = 0;
    }
    const dpCur = new Float64Array((n1 + 1) * W);
    for (let i = 0; i <= n1; i++) {
      const base = i * W;
      for (let j = 0; j <= n2; j++) {
        dpCur[base + j] = (G1[base + j] + G2[base + j]) % MOD;
      }
    }
    dpNext = dpCur;
  }
  const total = dpNext[0];
  const emb = (w) => {
    const m = w.length;
    if (T > m) return 0;
    // e[i] = ways to embed target[t..] in w[i..]
    let e = new Float64Array(m + 1).fill(1);
    for (let t = T - 1; t >= 0; t--) {
      const ch = target.charCodeAt(t);
      const ne = new Float64Array(m + 1);
      let acc = 0;
      for (let i = m - 1; i >= 0; i--) {
        if (w.charCodeAt(i) === ch) acc = (acc + e[i + 1]) % MOD;
        ne[i] = acc;
      }
      e = ne;
    }
    return e[0];
  };
  let ans = (total - emb(word1) - emb(word2)) % MOD;
  return ((ans % MOD) + MOD) % MOD;
};
