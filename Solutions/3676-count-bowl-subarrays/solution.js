// the two ends differ, so exactly one is the smaller "rim". Two disjoint cases:
// - nums[l] > nums[r]: then l is the previous-greater element of r (everything between is < nums[r])
// each valid bowl is counted once, provided the span has at least one element in the middle (r - l >= 2). Compute
/**
 * @param {number[]} nums
 * @return {number}
 */
var bowlSubarrays = function (nums) {
  const n = nums.length;
  let count = 0;
  const stack = []; // indices, strictly decreasing values
  for (let i = 0; i < n; i++) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      const l = stack.pop();
      if (i - l >= 2) count++; // r = i is next-greater of l, nums[l] < nums[i]
    }
    stack.push(i);
  }
  stack.length = 0;
  for (let i = n - 1; i >= 0; i--) {
    while (stack.length && nums[stack[stack.length - 1]] < nums[i]) {
      const r = stack.pop();
      if (r - i >= 2) count++; // l = i is previous-greater of r, nums[i] > nums[r]
    }
    stack.push(i);
  }
  return count;
};
