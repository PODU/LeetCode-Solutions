/**
 * @param {number[]} nums
 * @param {number[][]} queries
 * @return {number[]}
 */
var sumEvenAfterQueries = function(nums, queries) {
    let evenSum = 0;
    for (const v of nums) {
        if (v % 2 === 0) evenSum += v;
    }

    const out = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        const [val, idx] = queries[i];
        if (nums[idx] % 2 === 0) evenSum -= nums[idx];
        nums[idx] += val;
        if (nums[idx] % 2 === 0) evenSum += nums[idx];
        out[i] = evenSum;
    }
    return out;
};
