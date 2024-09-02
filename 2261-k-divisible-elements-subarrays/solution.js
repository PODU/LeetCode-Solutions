/**
 * @param {number[]} nums
 * @param {number} k
 * @param {number} p
 * @return {number}
 */
// n <= 200, so enumerate every subarray. For each start, extend the end
var countDistinct = function(nums, k, p) {
    const n = nums.length;
    const seen = new Set();
    for (let i = 0; i < n; i++) {
        let div = 0, key = '';
        for (let j = i; j < n; j++) {
            if (nums[j] % p === 0) div++;
            if (div > k) break;
            key += nums[j] + ',';
            seen.add(key);
        }
    }
    return seen.size;
};
