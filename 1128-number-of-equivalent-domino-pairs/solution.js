/**
 * @param {number[][]} dominoes
 * @return {number}
 */
// normalize each domino to (min, max) key; sum C(count, 2) via a
var numEquivDominoPairs = function(dominoes) {
    const counts = new Array(100).fill(0);
    let pairs = 0;
    for (const [a, b] of dominoes) {
        const key = a < b ? a * 10 + b : b * 10 + a;
        pairs += counts[key];
        counts[key]++;
    }
    return pairs;
};
