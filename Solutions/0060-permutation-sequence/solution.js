/**
 * @param {number} n
 * @param {number} k
 * @return {string}
 */
var getPermutation = function(n, k) {
    // factorials 0! .. n!
    const fact = new Array(n + 1);
    fact[0] = 1;
    for (let i = 1; i <= n; i++) fact[i] = fact[i - 1] * i;

    const digits = [];
    for (let i = 1; i <= n; i++) digits.push(i);

    k -= 1; // convert to 0-indexed
    let result = '';

    for (let i = n; i >= 1; i--) {
        const idx = Math.floor(k / fact[i - 1]);
        k %= fact[i - 1];
        result += digits[idx];
        digits.splice(idx, 1);
    }

    return result;
};
