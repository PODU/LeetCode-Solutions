/**
 * @param {number[]} nums
 * @return {number}
 */
var minOperations = function (nums) {
  const freq = new Map();
  for (const x of nums) freq.set(x, (freq.get(x) || 0) + 1);
  let ops = 0;
  for (const f of freq.values()) {
    if (f === 1) return -1;
    ops += Math.ceil(f / 3);
  }
  return ops;
};
