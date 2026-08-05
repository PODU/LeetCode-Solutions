// count each digit's frequency, then scan adjacent pairs left to right; a pair is valid when the two
/**
 * @param {string} s
 * @return {string}
 */
var findValidPair = function (s) {
  const cnt = new Array(10).fill(0);
  for (const ch of s) cnt[+ch]++;
  for (let i = 0; i + 1 < s.length; i++) {
    const a = +s[i], b = +s[i + 1];
    if (a !== b && cnt[a] === a && cnt[b] === b) return s[i] + s[i + 1];
  }
  return "";
};
