/**
 * @param {number[]} nums
 * @return {boolean}
 */
var isGoodArray = function(nums) {
    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    let g = 0;
    for (const v of nums) {
        g = gcd(g, v);
        if (g === 1) return true;
    }
    return g === 1;
};
