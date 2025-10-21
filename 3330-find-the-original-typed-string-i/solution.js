// 1 + sum over runs of (runLength - 1)
/**
 * @param {string} word
 * @return {number}
 */
var possibleStringCount = function (word) {
  let ans = 1;
  for (let i = 1; i < word.length; i++) if (word[i] === word[i - 1]) ans++;
  return ans;
};
