// every c). Validity is monotonic in the left endpoint, so slide a window: for each right,
// yields a valid substring ending at right, so add `left`. O(n)
/**
 * @param {string} word1
 * @param {string} word2
 * @return {number}
 */
var validSubstringCount = function (word1, word2) {
  const need = new Int32Array(26);
  let required = 0;
  for (let i = 0; i < word2.length; i++) { const c = word2.charCodeAt(i) - 97; if (need[c]++ === 0) required++; }
  const cnt = new Int32Array(26);
  const n = word1.length;
  let ans = 0, left = 0, formed = 0;
  for (let right = 0; right < n; right++) {
    const c = word1.charCodeAt(right) - 97;
    cnt[c]++;
    if (cnt[c] === need[c]) formed++;
    while (formed === required) {
      const lc = word1.charCodeAt(left) - 97;
      cnt[lc]--;
      if (cnt[lc] === need[lc] - 1) formed--;
      left++;
    }
    ans += left; // starts 0..left-1 are all valid for this right
  }
  return ans;
};
