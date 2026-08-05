// brute-force the range; a number is symmetric if it has an even digit count and
// its two halves have equal digit sums. O((high-low) * digits)
/**
 * @param {number} low
 * @param {number} high
 * @return {number}
 */
var countSymmetricIntegers = function (low, high) {
  let c = 0;
  for (let x = low; x <= high; x++) {
    const s = '' + x;
    if (s.length % 2 !== 0) continue;
    const h = s.length / 2;
    let a = 0, b = 0;
    for (let i = 0; i < h; i++) a += +s[i];
    for (let i = h; i < s.length; i++) b += +s[i];
    if (a === b) c++;
  }
  return c;
};
