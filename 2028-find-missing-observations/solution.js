/**
 * @param {number[]} rolls
 * @param {number} mean
 * @param {number} n
 * @return {number[]}
 */
var missingRolls = function(rolls, mean, n) {
    const m = rolls.length;
    let sum = 0;
    for (const r of rolls) sum += r;
    const need = mean * (n + m) - sum;
    if (need < n || need > 6 * n) return [];
    const base = Math.floor(need / n), rem = need % n;
    const res = new Array(n).fill(base);
    for (let i = 0; i < rem; i++) res[i]++;
    return res;
};
