/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var splitArray = function(nums, k) {
    let lo = 0;
    let hi = 0;
    for (const x of nums) {
        if (x > lo) lo = x;
        hi += x;
    }

    // number of subarrays needed if no subarray sum may exceed `cap`
    const partitionsNeeded = (cap) => {
        let count = 1;
        let running = 0;
        for (const x of nums) {
            if (running + x > cap) {
                count++;
                running = x;
            } else {
                running += x;
            }
        }
        return count;
    };

    while (lo < hi) {
        const mid = lo + Math.floor((hi - lo) / 2);
        if (partitionsNeeded(mid) <= k) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }

    return lo;
};
