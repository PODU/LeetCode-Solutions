/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
// monotonic increasing stack. Pop the top whenever a smaller value
var mostCompetitive = function(nums, k) {
    const n = nums.length;
    const stack = [];
    for (let i = 0; i < n; i++) {
        while (stack.length && stack[stack.length - 1] > nums[i] && stack.length + (n - i) > k) {
            stack.pop();
        }
        if (stack.length < k) stack.push(nums[i]);
    }
    return stack;
};
