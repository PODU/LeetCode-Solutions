/**
 * @param {number[]} deck
 * @return {boolean}
 */
// group sizes must all be multiples of some x >= 2, i.e. the gcd of
var hasGroupsSizeX = function(deck) {
    const counts = new Map();
    for (const card of deck) {
        counts.set(card, (counts.get(card) || 0) + 1);
    }

    const gcd = (a, b) => b === 0 ? a : gcd(b, a % b);
    let g = 0;
    for (const c of counts.values()) {
        g = gcd(g, c);
    }
    return g >= 2;
};
