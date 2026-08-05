// partition word1 into contiguous substrings; each substring is transformed into the matching slice of
// but two mismatches i,j that satisfy A[i]==B[j] and A[j]==B[i] can be fixed together by a single swap
// pairing positions needing x->y with positions needing y->x. Reversing the whole substring costs 1 op
// dp[j] = min over i of dp[i] + cost(word1[i..j-1], word2[i..j-1]). O(n^3)
/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var minOperations = function (word1, word2) {
  const n = word1.length;
  const a = new Int32Array(n), b = new Int32Array(n);
  for (let i = 0; i < n; i++) { a[i] = word1.charCodeAt(i) - 97; b[i] = word2.charCodeAt(i) - 97; }
  const cnt = new Int32Array(26 * 26);
  // cost of converting a-substring [i..j] (using getA to fetch source char) to b[i..j]
  const noReverse = (i, j, getA) => {
    let bad = 0;
    for (let p = i; p <= j; p++) {
      const av = getA(p), bv = b[p];
      if (av !== bv) { bad++; cnt[av * 26 + bv]++; }
    }
    let matches = 0;
    // count each unordered pair (x,y) once: min positions needing x->y vs y->x
    for (let x = 0; x < 26; x++) {
      for (let y = x + 1; y < 26; y++) {
        matches += Math.min(cnt[x * 26 + y], cnt[y * 26 + x]);
      }
    }
    // reset used counts
    for (let p = i; p <= j; p++) { const av = getA(p), bv = b[p]; if (av !== bv) cnt[av * 26 + bv] = 0; }
    return bad - matches;
  };
  const cost = (i, j) => {
    const straight = noReverse(i, j, (p) => a[p]);
    const reversed = 1 + noReverse(i, j, (p) => a[i + j - p]);
    return Math.min(straight, reversed);
  };

  const dp = new Array(n + 1).fill(Infinity);
  dp[0] = 0;
  for (let j = 1; j <= n; j++) {
    for (let i = 0; i < j; i++) {
      if (dp[i] === Infinity) continue;
      const c = dp[i] + cost(i, j - 1);
      if (c < dp[j]) dp[j] = c;
    }
  }
  return dp[n];
};
