/**
 * @param {number[]} nums
 * @return {number}
 */
var maxScore = function(nums) {
    nums.sort((a, b) => b - a);
    let sum = 0, score = 0;
    for (const x of nums) {
        sum += x;
        if (sum > 0) score++; else break;
    }
    return score;
};
