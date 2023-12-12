/**
 * @param {number[][]} targetGrid
 * @return {boolean}
 */
// each color fills its bounding rectangle in one turn
var isPrintable = function(targetGrid) {
    const m = targetGrid.length, n = targetGrid[0].length;
    const MAXC = 61;
    const minR = new Array(MAXC).fill(Infinity), maxR = new Array(MAXC).fill(-1);
    const minC = new Array(MAXC).fill(Infinity), maxC = new Array(MAXC).fill(-1);
    const present = new Uint8Array(MAXC);
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            const c = targetGrid[i][j];
            present[c] = 1;
            if (i < minR[c]) minR[c] = i;
            if (i > maxR[c]) maxR[c] = i;
            if (j < minC[c]) minC[c] = j;
            if (j > maxC[c]) maxC[c] = j;
        }
    }
    const adj = Array.from({ length: MAXC }, () => new Set());
    const indeg = new Int32Array(MAXC);
    for (let c = 1; c < MAXC; c++) {
        if (!present[c]) continue;
        for (let i = minR[c]; i <= maxR[c]; i++) {
            for (let j = minC[c]; j <= maxC[c]; j++) {
                const other = targetGrid[i][j];
                if (other !== c && !adj[c].has(other)) {
                    adj[c].add(other);
                    indeg[other]++;
                }
            }
        }
    }
    const queue = [];
    let processed = 0, colors = 0;
    for (let c = 1; c < MAXC; c++) {
        if (present[c]) { colors++; if (indeg[c] === 0) queue.push(c); }
    }
    while (queue.length) {
        const c = queue.pop();
        processed++;
        for (const next of adj[c]) {
            if (--indeg[next] === 0) queue.push(next);
        }
    }
    return processed === colors;
};
