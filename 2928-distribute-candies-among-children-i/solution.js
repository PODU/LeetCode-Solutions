// brute-force first two children; third is determined. O(limit^2)
/**
 * @param {number} n
 * @param {number} limit
 * @return {number}
 */
var distributeCandies = function (n, limit) {
  let ways = 0;
  for (let a = 0; a <= limit; a++)
    for (let b = 0; b <= limit; b++) {
      const c = n - a - b;
      if (c >= 0 && c <= limit) ways++;
    }
  return ways;
};
