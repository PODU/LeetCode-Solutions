/**
 * @param {number[]} deck
 * @return {number[]}
 */
var deckRevealedIncreasing = function(deck) {
    const n = deck.length;
    deck.sort((a, b) => a - b);

    const queue = Array.from({ length: n }, (_, i) => i);
    let head = 0;
    const out = new Array(n);

    for (const card of deck) {
        out[queue[head++]] = card; // reveal this position
        if (head < queue.length) {
            queue.push(queue[head++]); // next position goes under
        }
    }
    return out;
};
