/**
 * @param {number} n
 * @return {number}
 */
// lagrange's four-square theorem: every natural number is the sum of at most four squares
var numSquares = function (n) {
  /**
   * @param {number} x
   * @return {boolean} true if x is a perfect square
   */
  const isSquare = function (x) {
    const r = Math.floor(Math.sqrt(x));
    return r * r === x;
  };

  if (isSquare(n)) return 1;

  // case 4: n = 4^a * (8b + 7)
  let m = n;
  while (m % 4 === 0) m /= 4;
  if (m % 8 === 7) return 4;

  // case 2: sum of two squares
  for (let i = 1; i * i <= n; i++) {
    if (isSquare(n - i * i)) return 2;
  }

  // case 3: remaining values
  return 3;
};
