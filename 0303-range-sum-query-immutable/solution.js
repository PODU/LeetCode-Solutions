/**
 * @param {number[]} nums
 */
// precompute prefix sums where prefix[i] = sum of nums[0..i-1]
var NumArray = function(nums) {
    const n = nums.length;
    this.prefix = new Array(n + 1);
    this.prefix[0] = 0;
    for (let i = 0; i < n; i++) {
        this.prefix[i + 1] = this.prefix[i] + nums[i];
    }
};

/**
 * @param {number} left
 * @param {number} right
 * @return {number}
 */
NumArray.prototype.sumRange = function(left, right) {
    return this.prefix[right + 1] - this.prefix[left];
};

