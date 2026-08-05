/**
 * @param {number[]} houses
 * @param {number[][]} cost
 * @param {number} m
 * @param {number} n
 * @param {number} target
 * @return {number}
 */
var minCost = function(houses, cost, m, n, target) {
    const INF = Infinity;
    let prev = Array.from({ length: n + 1 }, () => new Array(target + 1).fill(INF));
    if (houses[0] !== 0) {
        prev[houses[0]][1] = 0;
    } else {
        for (let c = 1; c <= n; c++) prev[c][1] = cost[0][c - 1];
    }
    for (let i = 1; i < m; i++) {
        const cur = Array.from({ length: n + 1 }, () => new Array(target + 1).fill(INF));
        const loC = houses[i] !== 0 ? houses[i] : 1;
        const hiC = houses[i] !== 0 ? houses[i] : n;
        for (let c = loC; c <= hiC; c++) {
            const payC = houses[i] !== 0 ? 0 : cost[i][c - 1];
            for (let g = 1; g <= Math.min(target, i + 1); g++) {
                let best = INF;
                for (let pc = 1; pc <= n; pc++) {
                    const v = pc === c ? prev[pc][g] : prev[pc][g - 1];
                    if (v < best) best = v;
                }
                if (best < INF) cur[c][g] = best + payC;
            }
        }
        prev = cur;
    }
    let ans = INF;
    for (let c = 1; c <= n; c++) if (prev[c][target] < ans) ans = prev[c][target];
    return ans === INF ? -1 : ans;
};
