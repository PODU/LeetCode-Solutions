// replace each number by its digit sum, return the minimum
/**
 * @param {number[]} nums
 * @return {number}
 */
var minElement = function (nums) {
  const ds = (x) => { let s = 0; while (x > 0) { s += x % 10; x = (x / 10) | 0; } return s; };
  let mn = Infinity;
  for (const v of nums) { const d = ds(v); if (d < mn) mn = d; }
  return mn;
};
