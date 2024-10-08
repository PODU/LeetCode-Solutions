/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// for any a,b, popcount(a|b) + popcount(a&b) = popcount(a) + popcount(b) (each
var countExcellentPairs = function(nums, k) {
    const distinct = new Set(nums);
    const bucket = new Array(31).fill(0); // count of distinct values by popcount
    const pc = (x) => { let c = 0; while (x) { c += x & 1; x >>>= 1; } return c; };
    for (const v of distinct) bucket[pc(v)]++;
    // suffix[b] = number of distinct values with popcount >= b
    const suffix = new Array(32).fill(0);
    for (let b = 30; b >= 0; b--) suffix[b] = suffix[b + 1] + bucket[b];
    let ans = 0;
    for (let b = 0; b <= 30; b++) {
        if (bucket[b] === 0) continue;
        const need = Math.max(0, k - b);
        if (need > 30) continue;
        ans += bucket[b] * suffix[need];
    }
    return ans;
};
