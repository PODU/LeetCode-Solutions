// this is interval scheduling: each valid substring is an interval [i, j] with word[i]==word[j] and
// right tracking the earliest index of each letter in the current window; the first time the current
/**
 * @param {string} word
 * @return {number}
 */
var maxSubstrings = function (word) {
  const first = new Int32Array(26).fill(-1);
  let count = 0;
  for (let j = 0; j < word.length; j++) {
    const c = word.charCodeAt(j) - 97;
    if (first[c] !== -1 && j - first[c] >= 3) {
      count++;
      first.fill(-1); // reset window; next intervals start after j
    } else if (first[c] === -1) {
      first[c] = j;
    }
  }
  return count;
};
