/**
 * @param {string} text
 * @return {number}
 */
// count letters; answer is the min of b, a, n, l/2, o/2
var maxNumberOfBalloons = function(text) {
    const counts = {};
    for (const ch of text) counts[ch] = (counts[ch] || 0) + 1;

    return Math.min(
        counts.b || 0,
        counts.a || 0,
        counts.n || 0,
        Math.floor((counts.l || 0) / 2),
        Math.floor((counts.o || 0) / 2)
    );
};
