// if numFriends == 1 the only split is the whole word. Otherwise any single part can be as long as
// with len = min(n - i, n - numFriends + 1) and keep the max. O(n^2)
/**
 * @param {string} word
 * @param {number} numFriends
 * @return {string}
 */
var answerString = function (word, numFriends) {
  const n = word.length;
  if (numFriends === 1) return word;
  const maxLen = n - numFriends + 1;
  let best = '';
  for (let i = 0; i < n; i++) {
    const cand = word.slice(i, i + Math.min(n - i, maxLen));
    if (cand > best) best = cand;
  }
  return best;
};
