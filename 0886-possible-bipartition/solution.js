/**
 * @param {number} n
 * @param {number[][]} dislikes
 * @return {boolean}
 */
var possibleBipartition = function(n, dislikes) {
    const adj = Array.from({ length: n + 1 }, () => []);
    for (const [a, b] of dislikes) {
        adj[a].push(b);
        adj[b].push(a);
    }

    const color = new Int8Array(n + 1); // 0 unvisited, 1 / -1 the two groups

    for (let start = 1; start <= n; start++) {
        if (color[start] !== 0) continue;
        color[start] = 1;
        let queue = [start];
        while (queue.length > 0) {
            const next = [];
            for (const u of queue) {
                for (const v of adj[u]) {
                    if (color[v] === 0) {
                        color[v] = -color[u];
                        next.push(v);
                    } else if (color[v] === color[u]) {
                        return false;
                    }
                }
            }
            queue = next;
        }
    }
    return true;
};
