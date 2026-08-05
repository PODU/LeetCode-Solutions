// build the string; each 'i' reverses what's typed so far. O(n) amortized (reverse
// on a growing buffer is O(n) total in the worst case -> O(n^2) chars, fine for n<=100)
/**
 * @param {string} s
 * @return {string}
 */
var finalString = function (s) {
  const arr = [];
  for (const c of s) {
    if (c === 'i') arr.reverse();
    else arr.push(c);
  }
  return arr.join('');
};
