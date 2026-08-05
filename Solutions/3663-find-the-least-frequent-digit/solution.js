// count each digit's occurrences in n, then return the smallest digit whose frequency is minimal among
// the digits that appear. O(digits)
/**
 * @param {number} n
 * @return {number}
 */
var getLeastFrequentDigit = function (n) {
  const cnt = new Array(10).fill(0);
  for (const ch of String(n)) cnt[ch.charCodeAt(0) - 48]++;
  let best = -1, bestCnt = Infinity;
  for (let d = 0; d < 10; d++) {
    if (cnt[d] > 0 && cnt[d] < bestCnt) { bestCnt = cnt[d]; best = d; }
  }
  return best;
};
