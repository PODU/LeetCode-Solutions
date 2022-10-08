/**
 * @param {number[]} nums
 * @param {number} k
 * @return {boolean}
 */
// A subarray sum is divisible by k iff two prefix sums share the same remainder mod k
var checkSubarraySum = function(nums, k) {
    const seen = new Map();
    seen.set(0, -1);
    let sum = 0;
    for (let i = 0; i < nums.length; i++) {
        sum += nums[i];
        let remainder = sum % k;
        if (remainder < 0) remainder += k;
        if (seen.has(remainder)) {
            if (i - seen.get(remainder) >= 2) return true;
        } else {
            seen.set(remainder, i);
        }
    }
    return false;
};
