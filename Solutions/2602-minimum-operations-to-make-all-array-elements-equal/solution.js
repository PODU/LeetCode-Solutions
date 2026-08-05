/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
// sort nums and build a prefix-sum array. For each query target q, split nums at q via
var minOperations = function(nums, queries) {
    nums.sort((a, b) => a - b);
    const n = nums.length;
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + nums[i];

    return queries.map((q) => {
        // number of elements < q
        let lo = 0, hi = n;
        while (lo < hi) { const m = (lo + hi) >> 1; if (nums[m] < q) lo = m + 1; else hi = m; }
        const leftCount = lo, leftSum = prefix[lo];
        const rightCount = n - lo, rightSum = prefix[n] - prefix[lo];
        return (q * leftCount - leftSum) + (rightSum - q * rightCount);
    });
};
