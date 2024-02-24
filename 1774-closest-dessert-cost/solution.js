/**
 * @param {number[]} baseCosts
 * @param {number[]} toppingCosts
 * @param {number} target
 * @return {number}
 */
var closestCost = function(baseCosts, toppingCosts, target) {
    const m = toppingCosts.length;
    let best = Infinity;
    const consider = (cost) => {
        const d = Math.abs(cost - target), bd = Math.abs(best - target);
        if (d < bd || (d === bd && cost < best)) best = cost;
    };
    const dfs = (i, cost) => {
        if (i === m) { consider(cost); return; }
        dfs(i + 1, cost); // 0 of this topping
        dfs(i + 1, cost + toppingCosts[i]); // 1
        dfs(i + 1, cost + 2 * toppingCosts[i]); // 2
    };
    for (const base of baseCosts) dfs(0, base);
    return best;
};
