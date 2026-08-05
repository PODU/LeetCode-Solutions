// replacing with the same value is allowed, so best original 3-product is
// always achievable. Otherwise replace a third index and pair the two
// largest-|x| elements with t = +-1e5. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var maxProduct = function (nums) {
  const a = nums.slice().sort((x, y) => x - y);
  const n = a.length;
  const best3 = Math.max(
    a[n - 1] * a[n - 2] * a[n - 3],
    a[0] * a[1] * a[n - 1]
  );
  const byAbs = nums.slice().sort((x, y) => Math.abs(y) - Math.abs(x));
  const pair = byAbs[0] * byAbs[1];
  const candB = pair === 0 ? 0 : Math.abs(pair) * 100000;
  return Math.max(best3, candB);
};
