// classify each element L (<a) / M ([a,b]) / H (>b); min adjacent swaps to
// reach L..M..H = inversion count between categories (single pass with
// running counts). Fits in a double (< n^2/2 = 5e9), mod at the end. O(n)
/**
 * @param {number[]} nums
 * @param {number} a
 * @param {number} b
 * @return {number}
 */
var minAdjacentSwaps = function (nums, a, b) {
  let cm = 0, ch = 0, inv = 0;
  for (const v of nums) {
    if (v < a) inv += cm + ch;
    else if (v <= b) { inv += ch; cm++; }
    else ch++;
  }
  return inv % 1000000007;
};
