/**
 * @param {number[]} nums
 * @param {number} key
 * @return {number}
 */
var mostFrequent = function(nums, key) {
    const cnt = new Map();
    let best = -1, bestC = 0;
    for (let i = 0; i + 1 < nums.length; i++) {
        if (nums[i] === key) {
            const t = nums[i + 1];
            const c = (cnt.get(t) || 0) + 1;
            cnt.set(t, c);
            if (c > bestC) { bestC = c; best = t; }
        }
    }
    return best;
};
