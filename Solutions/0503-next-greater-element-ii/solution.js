/**
 * @param {number[]} nums
 * @return {number[]}
 */
var nextGreaterElements = function(nums) {
    const n = nums.length;
    const result = new Array(n).fill(-1);
    const stack = []; // holds values, monotonic decreasing from bottom to top

    for (let i = 2 * n - 1; i >= 0; i--) {
        const val = nums[i % n];
        while (stack.length > 0 && stack[stack.length - 1] <= val) {
            stack.pop();
        }
        if (i < n) {
            result[i] = stack.length > 0 ? stack[stack.length - 1] : -1;
        }
        stack.push(val);
    }
    return result;
};
