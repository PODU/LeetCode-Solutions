// reverse the letter sequence and the special-char sequence independently,
/**
 * @param {string} s
 * @return {string}
 */
var reverseByType = function (s) {
  const isL = ch => ch >= 'a' && ch <= 'z';
  const letters = [], specials = [];
  for (const ch of s) (isL(ch) ? letters : specials).push(ch);
  letters.reverse();
  specials.reverse();
  let li = 0, si = 0, out = '';
  for (const ch of s) out += isL(ch) ? letters[li++] : specials[si++];
  return out;
};
