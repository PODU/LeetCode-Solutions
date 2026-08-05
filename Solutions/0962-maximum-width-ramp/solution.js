/**
 * @param {number[]} nums
 * @return {number}
 */
var maxWidthRamp = function(nums) {
    const n = nums.length;
    const stack = [];
    for (let i = 0; i < n; i++) {
        if (stack.length === 0 || nums[stack[stack.length - 1]] > nums[i]) {
            stack.push(i);
        }
    }

    let best = 0;
    for (let j = n - 1; j >= 0 && stack.length > 0; j--) {
        while (stack.length > 0 && nums[stack[stack.length - 1]] <= nums[j]) {
            best = Math.max(best, j - stack.pop());
        }
    }
    return best;
};
