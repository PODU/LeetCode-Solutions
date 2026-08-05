/**
 * @param {number[]} nums
 * @return {number}
 */
// n <= 1000, so directly enumerate every subarray by extending its right
var subArrayRanges = function(nums) {
    const n = nums.length;
    let sum = 0;
    for (let i = 0; i < n; i++) {
        let mn = nums[i], mx = nums[i];
        for (let j = i; j < n; j++) {
            if (nums[j] < mn) mn = nums[j];
            if (nums[j] > mx) mx = nums[j];
            sum += mx - mn;
        }
    }
    return sum;
};
