/**
 * @param {number} n
 * @param {number[][]} paths
 * @return {number[]}
 */
var gardenNoAdj = function(n, paths) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of paths) {
        adj[a].push(b);
        adj[b].push(a);
    }

    const type = new Array(n + 1).fill(0);
    for (let g = 1; g <= n; g++) {
        const used = new Set();
        for (const nb of adj[g]) {
            if (type[nb] !== 0) used.add(type[nb]);
        }
        for (let t = 1; t <= 4; t++) {
            if (!used.has(t)) {
                type[g] = t;
                break;
            }
        }
    }
    return type.slice(1);
};
