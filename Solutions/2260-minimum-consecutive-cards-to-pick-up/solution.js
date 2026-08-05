/**
 * @param {number[]} cards
 * @return {number}
 */
// the shortest window containing a matching pair spans two nearest equal
var minimumCardPickup = function(cards) {
    const last = new Map();
    let best = Infinity;
    for (let i = 0; i < cards.length; i++) {
        if (last.has(cards[i])) best = Math.min(best, i - last.get(cards[i]) + 1);
        last.set(cards[i], i);
    }
    return best === Infinity ? -1 : best;
};
