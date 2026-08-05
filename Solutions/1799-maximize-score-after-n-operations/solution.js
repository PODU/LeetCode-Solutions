/**
 * @param {number[]} nums
 * @return {number}
 */
var maxScore = function(nums) {
    const m = nums.length; // 2n
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    const g = Array.from({ length: m }, () => new Int32Array(m));
    for (let i = 0; i < m; i++) for (let j = i + 1; j < m; j++) g[i][j] = gcd(nums[i], nums[j]);

    const full = 1 << m;
    const dp = new Int32Array(full).fill(-1);
    const solve = (mask) => {
        if (dp[mask] !== -1) return dp[mask];
        // count used bits
        let used = 0, mm = mask;
        while (mm) { used += mm & 1; mm >>= 1; }
        if (used === m) { dp[mask] = 0; return 0; }
        const op = (used >> 1) + 1;
        let best = 0;
        for (let i = 0; i < m; i++) {
            if (mask & (1 << i)) continue;
            for (let j = i + 1; j < m; j++) {
                if (mask & (1 << j)) continue;
                const score = op * g[i][j] + solve(mask | (1 << i) | (1 << j));
                if (score > best) best = score;
            }
        }
        dp[mask] = best;
        return best;
    };
    return solve(0);
};
