/**
 * @param {number[]} nums
 * @return {number}
 */
var findGCD = function(nums) {
    let mn = nums[0], mx = nums[0];
    for (const x of nums) { if (x < mn) mn = x; if (x > mx) mx = x; }
    while (mn) { const t = mx % mn; mx = mn; mn = t; }
    return mx;
};
