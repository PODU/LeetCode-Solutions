/**
 * @param {string[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var smallestTrimmedNumbers = function(nums, queries) {
    const len = nums[0].length;
    return queries.map(([k, trim]) => {
        const idx = nums.map((s, i) => [s.slice(len - trim), i]);
        idx.sort((a, b) => (a[0] < b[0] ? -1 : a[0] > b[0] ? 1 : a[1] - b[1]));
        return idx[k - 1][1];
    });
};
