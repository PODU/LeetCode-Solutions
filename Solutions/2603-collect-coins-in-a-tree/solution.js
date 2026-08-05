/**
 * @param {number[]} coins
 * @param {number[][]} edges
 * @return {number}
 */
var collectTheCoins = function(coins, edges) {
    const n = coins.length;
    const adj = Array.from({ length: n }, () => new Set());
    for (const [a, b] of edges) { adj[a].add(b); adj[b].add(a); }
    const removed = new Uint8Array(n);
    let remaining = n;

    // phase 1: trim non-coin leaves repeatedly
    let queue = [];
    for (let i = 0; i < n; i++) if (adj[i].size <= 1 && coins[i] === 0) queue.push(i);
    while (queue.length) {
        const next = [];
        for (const u of queue) {
            if (removed[u]) continue;
            removed[u] = 1; remaining--;
            for (const v of adj[u]) {
                adj[v].delete(u);
                if (adj[v].size <= 1 && coins[v] === 0 && !removed[v]) next.push(v);
            }
            adj[u].clear();
        }
        queue = next;
    }

    for (let round = 0; round < 2; round++) {
        const leaves = [];
        for (let i = 0; i < n; i++) if (!removed[i] && adj[i].size === 1) leaves.push(i);
        for (const u of leaves) {
            removed[u] = 1; remaining--;
            for (const v of adj[u]) adj[v].delete(u);
            adj[u].clear();
        }
    }

    return remaining <= 1 ? 0 : (remaining - 1) * 2;
};
