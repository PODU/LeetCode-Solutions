/**
 * @param {number[]} nums
 * @param {number} target
 * @return {number[]}
 */
var targetIndices = function(nums, target) {
    let less = 0, eq = 0;
    for (const x of nums) { if (x < target) less++; else if (x === target) eq++; }
    const res = [];
    for (let i = 0; i < eq; i++) res.push(less + i);
    return res;
};
