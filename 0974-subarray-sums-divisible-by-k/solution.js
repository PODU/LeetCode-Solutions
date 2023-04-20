/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysDivByK = function(nums, k) {
    const counts = new Array(k).fill(0);
    counts[0] = 1;
    let mod = 0;
    let total = 0;
    for (const v of nums) {
        mod = ((mod + v) % k + k) % k;
        total += counts[mod];
        counts[mod]++;
    }
    return total;
};
