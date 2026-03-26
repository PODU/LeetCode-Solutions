// each nonzero decimal digit contributes exactly one base-10 component (digit * 10^place); that is the fewest
// possible. Emit them from the most significant place down. O(number of digits)
/**
 * @param {number} n
 * @return {number[]}
 */
var decimalRepresentation = function (n) {
  const res = [];
  let place = 1;
  while (n > 0) {
    const d = n % 10;
    if (d > 0) res.push(d * place);
    n = Math.floor(n / 10);
    place *= 10;
  }
  return res.reverse();
};
