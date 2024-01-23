/**
 * @param {number[]} nums
 * @return {number}
 */
var maximumUniqueSubarray = function(nums) {
    const seen = new Set();
    let l = 0, sum = 0, best = 0;
    for (let r = 0; r < nums.length; r++) {
        while (seen.has(nums[r])) {
            seen.delete(nums[l]);
            sum -= nums[l];
            l++;
        }
        seen.add(nums[r]);
        sum += nums[r];
        if (sum > best) best = sum;
    }
    return best;
};
