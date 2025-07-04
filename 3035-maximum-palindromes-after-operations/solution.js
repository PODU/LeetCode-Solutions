// all letters are freely swappable, so only the global multiset matters. A word
// shortest to longest while pair budget lasts. O(n log n + total)
/**
 * @param {string[]} words
 * @return {number}
 */
var maxPalindromesAfterOperations = function (words) {
  const cnt = new Array(26).fill(0);
  for (const w of words) for (let i = 0; i < w.length; i++) cnt[w.charCodeAt(i) - 97]++;
  let pairs = 0;
  for (const c of cnt) pairs += c >> 1;
  const lens = words.map(w => w.length).sort((a, b) => a - b);
  let ans = 0;
  for (const L of lens) {
    const need = L >> 1;
    if (pairs >= need) { pairs -= need; ans++; } else break;
  }
  return ans;
};
