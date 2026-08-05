// n, t are tiny (n <= 100, t <= 10). Scan upward from n; the digit product is divisible by t
// as soon as we hit a number containing a 0 digit (product 0) at the latest, so this halts fast
/**
 * @param {number} n
 * @param {number} t
 * @return {number}
 */
var smallestNumber = function (n, t) {
  for (let x = n; ; x++) {
    let p = 1, y = x;
    while (y > 0) { p *= y % 10; y = (y / 10) | 0; }
    if (p % t === 0) return x;
  }
};
