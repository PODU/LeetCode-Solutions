/**
 * @param {number[]} nums
 * @return {number}
 */
var countNicePairs = function(nums) {
    const MOD = 1000000007;
    const rev = (x) => {
        let r = 0;
        while (x > 0) { r = r * 10 + x % 10; x = (x / 10) | 0; }
        return r;
    };
    const seen = new Map();
    let count = 0;
    for (const x of nums) {
        const key = x - rev(x);
        const c = seen.get(key) || 0;
        count = (count + c) % MOD; // pairs with each earlier same-key index
        seen.set(key, c + 1);
    }
    return count;
};
