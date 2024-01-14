/**
 * @param {number[]} nums
 * @param {number} limit
 * @return {number}
 */
var minMoves = function(nums, limit) {
    const n = nums.length;
    const delta = new Int32Array(2 * limit + 2);
    for (let i = 0; i < n / 2; i++) {
        const a = nums[i], b = nums[n - 1 - i];
        const lo = Math.min(a, b) + 1;
        const hi = Math.max(a, b) + limit;
        const sum = a + b;
        // base cost 2 per pair; reduce to 1 over [lo,hi], to 0 at sum
        delta[lo] -= 1; delta[hi + 1] += 1;
        delta[sum] -= 1; delta[sum + 1] += 1;
    }
    let running = 0, best = Infinity;
    const pairs = n / 2;
    for (let T = 2; T <= 2 * limit; T++) {
        running += delta[T];
        const moves = pairs * 2 + running;
        if (moves < best) best = moves;
    }
    return best;
};
