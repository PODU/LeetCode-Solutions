/**
 * @param {number[][]} nums
 * @return {number}
 */
// collect the values on both diagonals (nums[i][i] and nums[i][n-1-i]) and return the
var diagonalPrime = function(nums) {
    const n = nums.length;
    const isPrime = (x) => {
        if (x < 2) return false;
        for (let d = 2; d * d <= x; d++) if (x % d === 0) return false;
        return true;
    };
    let best = 0;
    for (let i = 0; i < n; i++) {
        for (const v of [nums[i][i], nums[i][n - 1 - i]]) {
            if (v > best && isPrime(v)) best = v;
        }
    }
    return best;
};
