/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfUnique = function(nums) {
    const cnt = new Map();
    for (const x of nums) cnt.set(x, (cnt.get(x) || 0) + 1);
    let sum = 0;
    for (const [v, c] of cnt) if (c === 1) sum += v;
    return sum;
};
