/**
 * @param {number[]} nums
 * @return {number}
 */
// an element is deleted once some larger element to its left becomes its
var totalSteps = function(nums) {
    const stack = []; // [value, step]
    let ans = 0;
    for (const x of nums) {
        let step = 0;
        while (stack.length && stack[stack.length - 1][0] <= x) {
            step = Math.max(step, stack.pop()[1]);
        }
        step = stack.length ? step + 1 : 0;
        ans = Math.max(ans, step);
        stack.push([x, step]);
    }
    return ans;
};
