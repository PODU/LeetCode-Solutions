/**
 * @param {number[]} nums
 * @return {number}
 */
var firstMissingPositive = function(nums) {
  const n = nums.length;

  for (let i = 0; i < n; i++) {
    // keep swapping nums[i] into its correct slot (value v -> index v-1)
    // while it is in range and not already placed
    while (
      nums[i] > 0 &&
      nums[i] <= n &&
      nums[nums[i] - 1] !== nums[i]
    ) {
      const target = nums[i] - 1;
      const tmp = nums[target];
      nums[target] = nums[i];
      nums[i] = tmp;
    }
  }

  for (let i = 0; i < n; i++) {
    if (nums[i] !== i + 1) return i + 1;
  }

  return n + 1;
};
