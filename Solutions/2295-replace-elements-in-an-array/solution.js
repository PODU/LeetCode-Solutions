/**
 * @param {number[]} nums
 * @param {number[][]} operations
 * @return {number[]}
 */
var arrayChange = function(nums, operations) {
    const pos = new Map();
    for (let i = 0; i < nums.length; i++) pos.set(nums[i], i);
    for (const [a, b] of operations) {
        const i = pos.get(a);
        nums[i] = b;
        pos.delete(a);
        pos.set(b, i);
    }
    return nums;
};
