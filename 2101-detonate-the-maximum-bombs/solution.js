/**
 * @param {number[][]} bombs
 * @return {number}
 */
var maximumDetonation = function(bombs) {
    const n = bombs.length;
    const adj = Array.from({ length: n }, () => []);
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            if (i === j) continue;
            const dx = bombs[i][0] - bombs[j][0], dy = bombs[i][1] - bombs[j][1];
            if (dx * dx + dy * dy <= bombs[i][2] * bombs[i][2]) adj[i].push(j);
        }
    }
    let ans = 0;
    for (let s = 0; s < n; s++) {
        const vis = new Uint8Array(n);
        vis[s] = 1;
        const q = [s];
        let cnt = 1;
        for (let h = 0; h < q.length; h++) {
            for (const v of adj[q[h]]) if (!vis[v]) { vis[v] = 1; cnt++; q.push(v); }
        }
        if (cnt > ans) ans = cnt;
    }
    return ans;
};
