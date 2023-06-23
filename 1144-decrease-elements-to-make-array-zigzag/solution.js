/**
 * @param {number[]} nums
 * @return {number}
 */
var movesToMakeZigzag = function(nums) {
    const n = nums.length;
    const cost = [0, 0]; // valleys at even / odd indices
    for (let parity = 0; parity < 2; parity++) {
        for (let i = parity; i < n; i += 2) {
            let minNb = Infinity;
            if (i > 0) minNb = Math.min(minNb, nums[i - 1]);
            if (i < n - 1) minNb = Math.min(minNb, nums[i + 1]);
            if (nums[i] >= minNb) cost[parity] += nums[i] - (minNb - 1);
        }
    }
    return Math.min(cost[0], cost[1]);
};
