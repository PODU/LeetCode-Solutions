/**
 * @param {number[]} nums
 * @param {number} pivot
 * @return {number[]}
 */
var pivotArray = function(nums, pivot) {
    const less = [], eq = [], gr = [];
    for (const x of nums) {
        if (x < pivot) less.push(x);
        else if (x === pivot) eq.push(x);
        else gr.push(x);
    }
    return [...less, ...eq, ...gr];
};
