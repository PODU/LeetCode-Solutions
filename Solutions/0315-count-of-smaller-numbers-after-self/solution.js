/**
 * @param {number[]} nums
 * @return {number[]}
 */
var countSmaller = function(nums) {
  const n = nums.length;
  const result = new Array(n).fill(0);
  if (n === 0) return result;

  const sorted = Array.from(new Set(nums)).sort((a, b) => a - b);
  const rank = new Map();
  for (let i = 0; i < sorted.length; i++) rank.set(sorted[i], i + 1);

  const size = sorted.length;
  const bit = new Array(size + 1).fill(0);

  const update = (i) => {
    for (; i <= size; i += i & -i) bit[i]++;
  };
  const query = (i) => {
    let sum = 0;
    for (; i > 0; i -= i & -i) sum += bit[i];
    return sum;
  };

  for (let i = n - 1; i >= 0; i--) {
    const r = rank.get(nums[i]);
    result[i] = query(r - 1); // count of strictly smaller values seen to the right
    update(r);
  }

  return result;
};
