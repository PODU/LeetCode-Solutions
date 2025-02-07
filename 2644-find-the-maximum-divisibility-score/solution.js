/**
 * @param {number[]} nums
 * @param {number[]} divisors
 * @return {number}
 */
// for each divisor, count how many nums it divides. Keep the divisor with the highest count,
var maxDivScore = function(nums, divisors) {
    let bestDiv = Infinity, bestScore = -1;
    for (const d of divisors) {
        let score = 0;
        for (const x of nums) if (x % d === 0) score++;
        if (score > bestScore || (score === bestScore && d < bestDiv)) {
            bestScore = score;
            bestDiv = d;
        }
    }
    return bestDiv;
};
