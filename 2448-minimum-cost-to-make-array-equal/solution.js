/**
 * @param {number[]} nums
 * @param {number[]} cost
 * @return {number}
 */
var minCost = function(nums, cost) {
    const n = nums.length;
    const idx = nums.map((_, i) => i).sort((a, b) => nums[a] - nums[b]);
    let total = 0n;
    for (const c of cost) total += BigInt(c);
    let acc = 0n, target = nums[idx[0]];
    for (const i of idx) {
        acc += BigInt(cost[i]);
        if (acc * 2n >= total) { target = nums[i]; break; }
    }
    let ans = 0n;
    const t = BigInt(target);
    for (let i = 0; i < n; i++) {
        const d = BigInt(nums[i]) - t;
        ans += (d < 0n ? -d : d) * BigInt(cost[i]);
    }
    return Number(ans);
};
