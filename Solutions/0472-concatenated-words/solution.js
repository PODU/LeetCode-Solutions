/**
 * @param {string[]} words
 * @return {string[]}
 */
var findAllConcatenatedWordsInADict = function(words) {
  const dict = new Set(words);
  const result = [];

  const canForm = (word) => {
    const len = word.length;
    if (len === 0) return false;
    // dp[i] = word[0..i) can be split into dict pieces (each piece shorter
    // than the whole word so we never reuse the word itself)
    const dp = new Array(len + 1).fill(false);
    dp[0] = true;
    for (let i = 1; i <= len; i++) {
      for (let j = i - 1; j >= 0; j--) {
        if (!dp[j]) continue;
        if (j === 0 && i === len) continue;
        if (dict.has(word.slice(j, i))) {
          dp[i] = true;
          break;
        }
      }
    }
    return dp[len];
  };

  for (const word of words) {
    if (canForm(word)) result.push(word);
  }

  return result;
};
