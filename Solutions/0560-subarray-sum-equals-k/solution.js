// running prefix sum with a Map of prefix-sum frequencies seeded {0: 1}

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraySum = function(nums, k) {
    const counts = new Map([[0, 1]]);
    let sum = 0;
    let total = 0;
    for (const num of nums) {
        sum += num;
        total += counts.get(sum - k) || 0;
        counts.set(sum, (counts.get(sum) || 0) + 1);
    }
    return total;
};
