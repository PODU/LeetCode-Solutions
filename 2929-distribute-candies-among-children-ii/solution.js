// inclusion-exclusion over children exceeding the limit:
/**
 * @param {number} n
 * @param {number} limit
 * @return {number}
 */
var distributeCandies = function (n, limit) {
  const c2 = (x) => (x < 0 ? 0 : ((x + 2) * (x + 1)) / 2); // C(x+2, 2)
  const C3 = [1, 3, 3, 1];
  let ways = 0;
  for (let k = 0; k <= 3; k++) {
    const rem = n - k * (limit + 1);
    ways += (k % 2 === 0 ? 1 : -1) * C3[k] * c2(rem);
  }
  return ways;
};
