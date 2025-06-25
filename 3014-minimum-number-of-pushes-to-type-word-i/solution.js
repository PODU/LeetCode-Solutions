// assign letters to 8 keys, most-frequent letters to cheapest slots. Sorted
// frequencies desc: the i-th letter costs floor(i/8)+1 pushes per occurrence
// total = sum freq[i]*(floor(i/8)+1). O(n + 26 log 26)
/**
 * @param {string} word
 * @return {number}
 */
var minimumPushes = function (word) {
  const cnt = new Array(26).fill(0);
  for (const ch of word) cnt[ch.charCodeAt(0) - 97]++;
  cnt.sort((a, b) => b - a);
  let total = 0;
  for (let i = 0; i < 26; i++) if (cnt[i]) total += cnt[i] * (Math.floor(i / 8) + 1);
  return total;
};
