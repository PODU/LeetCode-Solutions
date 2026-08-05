/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
// track the previous 1's index; every gap must be > k
var kLengthApart = function(nums, k) {
    let prev = -Infinity;
    for (let i = 0; i < nums.length; i++) {
        if (nums[i] === 1) {
            if (i - prev <= k) return false;
            prev = i;
        }
    }
    return true;
};
