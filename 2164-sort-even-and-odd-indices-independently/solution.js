/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortEvenOdd = function(nums) {
    const n = nums.length;
    const even = [], odd = [];
    for (let i = 0; i < n; i++) (i % 2 === 0 ? even : odd).push(nums[i]);
    even.sort((a, b) => a - b);
    odd.sort((a, b) => b - a);
    const res = new Array(n);
    let ei = 0, oi = 0;
    for (let i = 0; i < n; i++) res[i] = i % 2 === 0 ? even[ei++] : odd[oi++];
    return res;
};
