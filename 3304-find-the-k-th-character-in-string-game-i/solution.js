// the character at 1-indexed position k is 'a' shifted by popcount(k-1): each doubling
// i (0-indexed) is the number of set bits in i
/**
 * @param {number} k
 * @return {character}
 */
var kthCharacter = function (k) {
  let i = k - 1, bits = 0;
  while (i) { bits += i & 1; i >>= 1; }
  return String.fromCharCode(97 + (bits % 26));
};
