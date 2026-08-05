/**
 * @param {string[]} words
 * @param {number[]} groups
 * @return {string[]}
 */
var getLongestSubsequence = function (words, groups) {
  const res = [words[0]];
  let last = groups[0];
  for (let i = 1; i < words.length; i++) {
    if (groups[i] !== last) { res.push(words[i]); last = groups[i]; }
  }
  return res;
};
