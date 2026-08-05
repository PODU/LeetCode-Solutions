// balanced when all present letters share one count, i.e. min nonzero count == max count. Scanning the 26 counts per
// extension is O(26) giving O(n^2 * 26) overall, well within limits
/**
 * @param {string} s
 * @return {number}
 */
var longestBalanced = function (s) {
  const n = s.length;
  let best = 1;
  for (let i = 0; i < n; i++) {
    const cnt = new Int32Array(26);
    for (let j = i; j < n; j++) {
      cnt[s.charCodeAt(j) - 97]++;
      let mn = Infinity, mx = 0;
      for (let c = 0; c < 26; c++) {
        if (cnt[c] > 0) { if (cnt[c] < mn) mn = cnt[c]; if (cnt[c] > mx) mx = cnt[c]; }
      }
      if (mn === mx && j - i + 1 > best) best = j - i + 1;
    }
  }
  return best;
};
