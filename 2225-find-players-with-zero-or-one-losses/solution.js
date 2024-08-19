/**
 * @param {number[][]} matches
 * @return {number[][]}
 */
// track a loss count for every player that appears (winners default to 0)
var findWinners = function(matches) {
    const losses = new Map();
    for (const [w, l] of matches) {
        if (!losses.has(w)) losses.set(w, 0);
        losses.set(l, (losses.get(l) || 0) + 1);
    }
    const zero = [], one = [];
    for (const [p, c] of losses) {
        if (c === 0) zero.push(p);
        else if (c === 1) one.push(p);
    }
    zero.sort((a, b) => a - b);
    one.sort((a, b) => a - b);
    return [zero, one];
};
