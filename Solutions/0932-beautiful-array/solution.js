/**
 * @param {number} n
 * @return {number[]}
 */
// divide and conquer via parity. If A is beautiful for m, then
var beautifulArray = function(n) {
    const memo = new Map([[1, [1]]]);

    const build = (m) => {
        if (memo.has(m)) return memo.get(m);
        const odds = build(Math.ceil(m / 2)).map(x => 2 * x - 1);
        const evens = build(Math.floor(m / 2)).map(x => 2 * x);
        const out = odds.concat(evens);
        memo.set(m, out);
        return out;
    };

    return build(n);
};
