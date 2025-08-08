// valid iff length >= 3, only letters/digits, at least one vowel and one
// consonant. O(n)
/**
 * @param {string} word
 * @return {boolean}
 */
var isValid = function (word) {
  if (word.length < 3) return false;
  let vowel = false, cons = false;
  for (const ch of word) {
    if (/[a-zA-Z]/.test(ch)) {
      if ('aeiouAEIOU'.includes(ch)) vowel = true; else cons = true;
    } else if (!/[0-9]/.test(ch)) return false;
  }
  return vowel && cons;
};
