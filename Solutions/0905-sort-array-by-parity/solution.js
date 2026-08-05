/**
 * @param {number[]} nums
 * @return {number[]}
 */
var sortArrayByParity = function(nums) {
    let lo = 0, hi = nums.length - 1;
    while (lo < hi) {
        if (nums[lo] % 2 === 0) {
            lo++;
        } else if (nums[hi] % 2 === 1) {
            hi--;
        } else {
            const t = nums[lo]; nums[lo] = nums[hi]; nums[hi] = t;
            lo++;
            hi--;
        }
    }
    return nums;
};
