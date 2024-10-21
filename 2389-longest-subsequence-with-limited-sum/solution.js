/**
 * @param {number[]} nums
 * @param {number[]} queries
 * @return {number[]}
 */
var answerQueries = function(nums, queries) {
    nums.sort((a, b) => a - b);
    const pre = new Array(nums.length);
    let s = 0;
    for (let i = 0; i < nums.length; i++) { s += nums[i]; pre[i] = s; }
    return queries.map(q => {
        // largest count c such that pre[c-1] <= q
        let lo = 0, hi = pre.length;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (pre[mid] <= q) lo = mid + 1; else hi = mid; }
        return lo;
    });
};
