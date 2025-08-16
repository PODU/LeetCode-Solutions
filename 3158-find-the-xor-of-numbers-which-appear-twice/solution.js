/**
 * @param {number[]} nums
 * @return {number}
 */
var duplicateNumbersXOR = function (nums) {
  const c = new Map();
  for (const x of nums) c.set(x, (c.get(x) || 0) + 1);
  let r = 0;
  for (const [k, v] of c) if (v === 2) r ^= k;
  return r;
};
