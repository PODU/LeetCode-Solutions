/**
 * @param {number[]} queries
 * @param {number} intLength
 * @return {number[]}
 */
var kthPalindrome = function(queries, intLength) {
    const half = Math.ceil(intLength / 2);
    const start = 10n ** BigInt(half - 1);
    const count = 9n * start; // number of valid halves
    const odd = intLength % 2 === 1;
    return queries.map((q) => {
        const k = BigInt(q);
        if (k > count) return -1;
        const prefix = start + (k - 1n);
        const s = prefix.toString();
        const rev = s.split('').reverse().join('');
        const pal = s + (odd ? rev.slice(1) : rev);
        return Number(pal);
    });
};
