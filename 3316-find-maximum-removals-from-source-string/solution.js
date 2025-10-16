// choose an embedding of pattern as a subsequence of source that leaves as many
// target-index characters unused as possible (unused target chars can all be removed)
// dp[j] = max removals so far having matched the first j pattern chars using the source
// or use it to match pattern[j] (kept, no removal). O(n * m)
/**
 * @param {string} source
 * @param {string} pattern
 * @param {number[]} targetIndices
 * @return {number}
 */
var maxRemovals = function (source, pattern, targetIndices) {
  const n = source.length, m = pattern.length;
  const isT = new Uint8Array(n);
  for (const idx of targetIndices) isT[idx] = 1;
  const NEG = -1e9;
  let dp = new Int32Array(m + 1).fill(NEG);
  dp[0] = 0;
  for (let i = 0; i < n; i++) {
    const nd = new Int32Array(m + 1).fill(NEG);
    const add = isT[i] ? 1 : 0;
    const sc = source.charCodeAt(i);
    for (let j = 0; j <= m; j++) {
      if (dp[j] <= NEG) continue;
      // skip source[i]
      if (dp[j] + add > nd[j]) nd[j] = dp[j] + add;
      if (j < m && sc === pattern.charCodeAt(j)) {
        if (dp[j] > nd[j + 1]) nd[j + 1] = dp[j];
      }
    }
    dp = nd;
  }
  return dp[m];
};
