/**
 * @param {number[][]} mat
 * @return {number}
 */
var minFlips = function(mat) {
    const m = mat.length;
    const n = mat[0].length;
    let start = 0;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (mat[r][c] === 1) start |= 1 << (r * n + c);
        }
    }
    if (start === 0) return 0;

    const masks = [];
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            let mask = 1 << (r * n + c);
            if (r > 0) mask |= 1 << ((r - 1) * n + c);
            if (r < m - 1) mask |= 1 << ((r + 1) * n + c);
            if (c > 0) mask |= 1 << (r * n + c - 1);
            if (c < n - 1) mask |= 1 << (r * n + c + 1);
            masks.push(mask);
        }
    }

    const seen = new Uint8Array(1 << (m * n));
    seen[start] = 1;
    let frontier = [start];
    let flips = 0;

    while (frontier.length > 0) {
        const next = [];
        flips++;
        for (const state of frontier) {
            for (const mask of masks) {
                const ns = state ^ mask;
                if (ns === 0) return flips;
                if (!seen[ns]) {
                    seen[ns] = 1;
                    next.push(ns);
                }
            }
        }
        frontier = next;
    }
    return -1;
};
