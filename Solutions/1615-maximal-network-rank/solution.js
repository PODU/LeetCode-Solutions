/**
 * @param {number} n
 * @param {number[][]} roads
 * @return {number}
 */
var maximalNetworkRank = function(n, roads) {
    const deg = new Int32Array(n);
    const connected = Array.from({ length: n }, () => new Uint8Array(n));
    for (const [a, b] of roads) {
        deg[a]++; deg[b]++;
        connected[a][b] = 1; connected[b][a] = 1;
    }
    let best = 0;
    for (let i = 0; i < n; i++) {
        for (let j = i + 1; j < n; j++) {
            const rank = deg[i] + deg[j] - connected[i][j];
            if (rank > best) best = rank;
        }
    }
    return best;
};
