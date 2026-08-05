/**
 * @param {number[][]} nums
 * @return {number[]}
 */
var intersection = function(nums) {
    const cnt = new Map();
    for (const arr of nums) for (const x of arr) cnt.set(x, (cnt.get(x) || 0) + 1);
    const res = [];
    for (const [v, c] of cnt) if (c === nums.length) res.push(v);
    return res.sort((a, b) => a - b);
};
