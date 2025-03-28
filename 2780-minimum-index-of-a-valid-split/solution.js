// the whole array's dominant element is the only candidate for both halves. Find
// sides have it dominant. O(n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumIndex = function (nums) {
  const n = nums.length;
  let cand = nums[0], votes = 0;
  for (const x of nums) { if (votes === 0) cand = x; votes += x === cand ? 1 : -1; }
  let total = 0;
  for (const x of nums) if (x === cand) total++;
  let left = 0;
  for (let i = 0; i < n - 1; i++) {
    if (nums[i] === cand) left++;
    const right = total - left;
    if (left * 2 > i + 1 && right * 2 > n - i - 1) return i;
  }
  return -1;
};
