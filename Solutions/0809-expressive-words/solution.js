/**
 * @param {string} s
 * @param {string[]} words
 * @return {number}
 */
// run-length encode s
var expressiveWords = function(s, words) {
  const canStretch = (word) => {
    let i = 0;
    let j = 0;
    const S = s.length;
    const W = word.length;
    while (i < S && j < W) {
      if (s[i] !== word[j]) return false;
      const ch = s[i];
      let sc = 0;
      while (i < S && s[i] === ch) { sc++; i++; }
      let wc = 0;
      while (j < W && word[j] === ch) { wc++; j++; }
      if (sc === wc) continue;
      if (sc >= 3 && sc >= wc) continue;
      return false;
    }
    return i === S && j === W;
  };

  let count = 0;
  for (const word of words) {
    if (canStretch(word)) count++;
  }
  return count;
};
