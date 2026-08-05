/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
// values are limited to [1,100]. Build prefix counts prefix[i][v] =
var minDifference = function(nums, queries) {
    const n = nums.length;
    const V = 100;
    const prefix = Array.from({ length: n + 1 }, () => new Int32Array(V + 1));
    for (let i = 0; i < n; i++) {
        prefix[i + 1].set(prefix[i]);
        prefix[i + 1][nums[i]]++;
    }
    return queries.map(([l, r]) => {
        let prev = -1, best = Infinity;
        for (let v = 1; v <= V; v++) {
            if (prefix[r + 1][v] - prefix[l][v] > 0) {
                if (prev !== -1 && v - prev < best) best = v - prev;
                prev = v;
            }
        }
        return best === Infinity ? -1 : best;
    });
};
