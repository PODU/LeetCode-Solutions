/**
 * @param {number[]} ranks
 * @param {character[]} suits
 * @return {string}
 */
// all five suits equal → "Flush". Otherwise look at rank multiplicities: a rank
var bestHand = function(ranks, suits) {
    if (suits.every(s => s === suits[0])) return "Flush";
    const cnt = new Map();
    let mx = 0;
    for (const r of ranks) { const c = (cnt.get(r) || 0) + 1; cnt.set(r, c); if (c > mx) mx = c; }
    if (mx >= 3) return "Three of a Kind";
    if (mx >= 2) return "Pair";
    return "High Card";
};
