/**
 * @param {number[]} basket1
 * @param {number[]} basket2
 * @return {number}
 */
var minCost = function(basket1, basket2) {
    const count = new Map();
    let minAll = Infinity;
    for (const v of basket1) { count.set(v, (count.get(v) || 0) + 1); if (v < minAll) minAll = v; }
    for (const v of basket2) { count.set(v, (count.get(v) || 0) - 1); if (v < minAll) minAll = v; }

    const moves = [];
    for (const [v, diff] of count) {
        if (diff % 2 !== 0) return -1;
        const half = Math.abs(diff) / 2;
        for (let i = 0; i < half; i++) moves.push(v);
    }
    moves.sort((a, b) => a - b);
    const m = moves.length / 2; // number of actual swaps
    let cost = 0;
    for (let i = 0; i < m; i++) cost += Math.min(moves[i], 2 * minAll);
    return cost;
};
