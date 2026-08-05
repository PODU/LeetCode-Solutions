// x+k it cannot become a new distinct value. O(n log n)
/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var maxDistinctElements = function (nums, k) {
  const a = nums.slice().sort((x, y) => x - y);
  let prev = -Infinity, cnt = 0;
  for (const x of a) {
    let val = x - k;
    if (val <= prev) val = prev + 1;
    if (val <= x + k) { prev = val; cnt++; }
  }
  return cnt;
};
