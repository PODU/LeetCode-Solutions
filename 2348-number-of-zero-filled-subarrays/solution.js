/**
 * @param {number[]} nums
 * @return {number}
 */
// A maximal run of L consecutive zeros contributes L*(L+1)/2 zero-filled
var zeroFilledSubarray = function(nums) {
    let ans = 0, run = 0;
    for (const x of nums) {
        if (x === 0) { run++; ans += run; }
        else run = 0;
    }
    return ans;
};
