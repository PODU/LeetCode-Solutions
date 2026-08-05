/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k1
 * @param {number} k2
 * @return {number}
 */
var minSumSquareDiff = function(nums1, nums2, k1, k2) {
    const n = nums1.length;
    const d = new Array(n);
    let mx = 0;
    for (let i = 0; i < n; i++) { d[i] = Math.abs(nums1[i] - nums2[i]); if (d[i] > mx) mx = d[i]; }
    const k = k1 + k2;
    const cost = (v) => { let c = 0; for (const x of d) if (x > v) c += x - v; return c; };
    // smallest cap v with cost(v) <= k
    let lo = 0, hi = mx;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (cost(mid) <= k) hi = mid; else lo = mid + 1; }
    const v = lo;
    let leftover = k - cost(v);
    let sum = 0n;
    let atV = 0; // count of values that end exactly at v (candidates to drop by 1 more)
    for (const x of d) {
        const val = Math.min(x, v);
        if (val === v && v > 0) atV++;
        sum += BigInt(val) * BigInt(val);
    }
    // drop `leftover` of the at-v values to v-1: each changes v^2 -> (v-1)^2, a decrease of 2v-1
    const drops = Math.min(leftover, atV);
    sum -= BigInt(drops) * BigInt(2 * v - 1);
    return Number(sum);
};
