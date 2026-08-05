// sort; for group size c the selected are the c smallest. Valid iff the largest
// selected < c and the smallest unselected > c. Count valid c in [0,n]. O(n log n)
/**
 * @param {number[]} nums
 * @return {number}
 */
var countWays = function (nums) {
  nums.sort((a, b) => a - b);
  const n = nums.length;
  let ways = 0;
  for (let c = 0; c <= n; c++) {
    const leftOk = c === 0 || nums[c - 1] < c;
    const rightOk = c === n || nums[c] > c;
    if (leftOk && rightOk) ways++;
  }
  return ways;
};
