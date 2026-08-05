/**
 * @param {number} n
 * @return {number}
 */
var minDays = function(n) {
    const memo = new Map();
    const dp = x => {
        if (x <= 1) return x;
        const hit = memo.get(x);
        if (hit !== undefined) return hit;
        const res = 1 + Math.min(x % 2 + dp(Math.floor(x / 2)), x % 3 + dp(Math.floor(x / 3)));
        memo.set(x, res);
        return res;
    };
    return dp(n);
};
