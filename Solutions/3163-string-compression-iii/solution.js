// "<count><char>". O(n)
/**
 * @param {string} word
 * @return {string}
 */
var compressedString = function (word) {
  let res = '', i = 0;
  while (i < word.length) {
    const c = word[i];
    let cnt = 0;
    while (i < word.length && word[i] === c && cnt < 9) { cnt++; i++; }
    res += cnt + c;
  }
  return res;
};
