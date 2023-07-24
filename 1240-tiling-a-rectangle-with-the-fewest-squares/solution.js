/**
 * @param {number} n
 * @param {number} m
 * @return {number}
 */
// skyline backtracking — maintain per-column filled heights,
var tilingRectangle = function(n, m) {
    if (m > n) [n, m] = [m, n]; // height n, width m (m smaller)
    let best = n * m; // all 1x1
    const heights = new Array(m).fill(0);

    const dfs = (used) => {
        if (used >= best) return;

        let minH = Infinity, pos = -1;
        for (let i = 0; i < m; i++) {
            if (heights[i] < minH) { minH = heights[i]; pos = i; }
        }
        if (minH === n) { best = used; return; }

        let end = pos;
        while (end < m && heights[end] === minH) end++;
        const maxSize = Math.min(end - pos, n - minH);

        for (let size = maxSize; size >= 1; size--) {
            for (let i = pos; i < pos + size; i++) heights[i] += size;
            dfs(used + 1);
            for (let i = pos; i < pos + size; i++) heights[i] -= size;
        }
    };
    dfs(0);
    return best;
};
