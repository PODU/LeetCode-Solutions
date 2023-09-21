/**
 * @param {number} lo
 * @param {number} hi
 * @param {number} k
 * @return {number}
 */
var getKth = function(lo, hi, k) {
    const memo = new Map([[1, 0]]);
    const power = (x) => {
        if (memo.has(x)) return memo.get(x);
        const next = x % 2 === 0 ? x / 2 : 3 * x + 1;
        const steps = power(next) + 1;
        memo.set(x, steps);
        return steps;
    };

    const values = [];
    for (let v = lo; v <= hi; v++) values.push(v);
    values.sort((a, b) => power(a) - power(b) || a - b);
    return values[k - 1];
};
