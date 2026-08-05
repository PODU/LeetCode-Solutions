/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
var waysToPartition = function(nums, k) {
    const n = nums.length;
    const prefix = new Array(n + 1);
    prefix[0] = 0;
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];
    const S = prefix[n];

    let base = 0;
    for (let p = 1; p < n; p++) if (prefix[p] * 2 === S) base++;
    let ans = base;

    const left = new Map(), right = new Map();
    for (let p = 1; p < n; p++) right.set(prefix[p], (right.get(prefix[p]) || 0) + 1);

    for (let i = 0; i < n; i++) {
        const delta = k - nums[i];
        let ways = 0;
        if ((S - delta) % 2 === 0) ways += right.get((S - delta) / 2) || 0; // pivots p > i
        if ((S + delta) % 2 === 0) ways += left.get((S + delta) / 2) || 0;  // pivots p <= i
        if (ways > ans) ans = ways;
        // advance i: pivot (i+1) moves from right (p>i) to left (p<=i+1)
        const p = i + 1;
        if (p < n) {
            const v = prefix[p];
            right.set(v, right.get(v) - 1);
            left.set(v, (left.get(v) || 0) + 1);
        }
    }
    return ans;
};
