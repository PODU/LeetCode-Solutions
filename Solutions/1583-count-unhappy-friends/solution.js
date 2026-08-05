/**
 * @param {number} n
 * @param {number[][]} preferences
 * @param {number[][]} pairs
 * @return {number}
 */
var unhappyFriends = function(n, preferences, pairs) {
    const rank = Array.from({ length: n }, () => new Int32Array(n));
    for (let x = 0; x < n; x++) {
        for (let r = 0; r < preferences[x].length; r++) rank[x][preferences[x][r]] = r;
    }
    const partner = new Int32Array(n);
    for (const [a, b] of pairs) { partner[a] = b; partner[b] = a; }
    let unhappy = 0;
    for (let x = 0; x < n; x++) {
        const y = partner[x];
        let bad = false;
        // check everyone x prefers over its own partner y
        for (let r = 0; r < rank[x][y]; r++) {
            const u = preferences[x][r];
            if (rank[u][x] < rank[u][partner[u]]) { bad = true; break; }
        }
        if (bad) unhappy++;
    }
    return unhappy;
};
