/**
 * @param {number[]} nums
 * @return {number}
 */
var minDeletion = function(nums) {
    const n = nums.length;
    let keep = 0, del = 0, last = 0;
    for (let i = 0; i < n; i++) {
        if (keep % 2 === 0) { keep++; last = nums[i]; }
        else if (nums[i] !== last) { keep++; }
        else del++;
    }
    if (keep % 2 === 1) del++;
    return del;
};
