/**
 * @param {number[]} nums
 * @return {number[]}
 */
// sort ascending so divisibility becomes a chain condition
var largestDivisibleSubset = function(nums) {
    const n = nums.length;
    if (n === 0) return [];

    nums.sort((x, y) => x - y);

    const dp = new Array(n).fill(1);
    const prev = new Array(n).fill(-1);
    let maxIdx = 0;

    for (let i = 1; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (nums[i] % nums[j] === 0 && dp[j] + 1 > dp[i]) {
                dp[i] = dp[j] + 1;
                prev[i] = j;
            }
        }
        if (dp[i] > dp[maxIdx]) maxIdx = i;
    }

    const result = [];
    for (let i = maxIdx; i !== -1; i = prev[i]) {
        result.push(nums[i]);
    }
    return result.reverse();
};
