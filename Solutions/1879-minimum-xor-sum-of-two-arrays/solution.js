/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @return {number}
 */
// bitmask DP over which elements of nums2 are already matched. The
var minimumXORSum = function(nums1, nums2) {
    const n = nums1.length;
    const full = 1 << n;
    const dp = new Array(full).fill(Infinity); // int32Array can't store Infinity
    dp[0] = 0;
    for (let mask = 0; mask < full; mask++) {
        if (dp[mask] === Infinity) continue;
        // count set bits = index i in nums1 to place next
        let i = 0, mm = mask;
        while (mm) { i += mm & 1; mm >>= 1; }
        if (i === n) continue;
        for (let j = 0; j < n; j++) {
            if (mask & (1 << j)) continue;
            const nxt = mask | (1 << j);
            const cost = dp[mask] + (nums1[i] ^ nums2[j]);
            if (cost < dp[nxt]) dp[nxt] = cost;
        }
    }
    return dp[full - 1];
};
