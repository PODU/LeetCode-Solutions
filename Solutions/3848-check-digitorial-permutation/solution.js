// the digit-factorial sum S is permutation-invariant, so a digitorial
/**
 * @param {number} n
 * @return {boolean}
 */
var isDigitorialPermutation = function (n) {
  const fact = [1, 1, 2, 6, 24, 120, 720, 5040, 40320, 362880];
  let S = 0;
  for (const ch of String(n)) S += fact[+ch];
  const key = x => String(x).split('').sort().join('');
  return key(S) === key(n);
};
