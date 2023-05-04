/**
 * @param {number} n
 * @param {number[][]} lamps
 * @param {number[][]} queries
 * @return {number[]}
 */
// count maps for rows, cols, diagonals (r - c) and anti-diagonals
var gridIllumination = function(n, lamps, queries) {
    const rows = new Map(), cols = new Map(), diag = new Map(), anti = new Map();
    const lampSet = new Set();
    const bump = (map, key, delta) => {
        const v = (map.get(key) || 0) + delta;
        if (v === 0) map.delete(key); else map.set(key, v);
    };

    for (const [r, c] of lamps) {
        const key = r * n + c;
        if (lampSet.has(key)) continue; // duplicate lamp
        lampSet.add(key);
        bump(rows, r, 1);
        bump(cols, c, 1);
        bump(diag, r - c, 1);
        bump(anti, r + c, 1);
    }

    const out = new Array(queries.length);
    for (let q = 0; q < queries.length; q++) {
        const [r, c] = queries[q];
        out[q] = (rows.get(r) || cols.get(c) || diag.get(r - c) || anti.get(r + c)) ? 1 : 0;

        for (let dr = -1; dr <= 1; dr++) {
            for (let dc = -1; dc <= 1; dc++) {
                const nr = r + dr, nc = c + dc;
                if (nr < 0 || nr >= n || nc < 0 || nc >= n) continue;
                const key = nr * n + nc;
                if (lampSet.has(key)) {
                    lampSet.delete(key);
                    bump(rows, nr, -1);
                    bump(cols, nc, -1);
                    bump(diag, nr - nc, -1);
                    bump(anti, nr + nc, -1);
                }
            }
        }
    }
    return out;
};
