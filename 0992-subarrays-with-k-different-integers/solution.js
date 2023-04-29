/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var subarraysWithKDistinct = function(nums, k) {
    const atMost = (limit) => {
        const counts = new Map();
        let left = 0;
        let total = 0;
        for (let right = 0; right < nums.length; right++) {
            counts.set(nums[right], (counts.get(nums[right]) || 0) + 1);
            while (counts.size > limit) {
                const v = nums[left];
                const c = counts.get(v) - 1;
                if (c === 0) counts.delete(v); else counts.set(v, c);
                left++;
            }
            total += right - left + 1;
        }
        return total;
    };

    return atMost(k) - atMost(k - 1);
};
