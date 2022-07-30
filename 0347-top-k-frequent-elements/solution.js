/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
var topKFrequent = function(nums, k) {
    const counts = new Map();
    for (const num of nums) {
        counts.set(num, (counts.get(num) || 0) + 1);
    }

    const buckets = Array.from({ length: nums.length + 1 }, () => []);
    for (const [num, count] of counts) {
        buckets[count].push(num);
    }

    const result = [];
    for (let count = buckets.length - 1; count >= 0 && result.length < k; count--) {
        for (const num of buckets[count]) {
            result.push(num);
            if (result.length === k) break;
        }
    }
    return result;
};
