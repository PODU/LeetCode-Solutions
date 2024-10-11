/**
 * @param {number[]} edges
 * @return {number}
 */
var longestCycle = function(edges) {
    const n = edges.length;
    const time = new Array(n).fill(0); // 0 = unvisited
    let clock = 1, ans = -1;
    for (let i = 0; i < n; i++) {
        if (time[i]) continue;
        const start = clock;
        let u = i;
        while (u !== -1 && time[u] === 0) { time[u] = clock++; u = edges[u]; }
        if (u !== -1 && time[u] >= start) ans = Math.max(ans, clock - time[u]);
    }
    return ans;
};
