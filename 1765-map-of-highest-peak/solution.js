/**
 * @param {number[][]} isWater
 * @return {number[][]}
 */
var highestPeak = function(isWater) {
    const m = isWater.length, n = isWater[0].length;
    const height = Array.from({ length: m }, () => new Array(n).fill(-1));
    const queue = [];
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (isWater[i][j] === 1) { height[i][j] = 0; queue.push(i * n + j); }
        }
    }
    const dirs = [1, 0, -1, 0, 0, 1, 0, -1];
    let head = 0;
    while (head < queue.length) {
        const cell = queue[head++];
        const r = (cell / n) | 0, c = cell % n;
        const h = height[r][c];
        for (let d = 0; d < 8; d += 2) {
            const nr = r + dirs[d], nc = c + dirs[d + 1];
            if (nr < 0 || nr >= m || nc < 0 || nc >= n || height[nr][nc] !== -1) continue;
            height[nr][nc] = h + 1;
            queue.push(nr * n + nc);
        }
    }
    return height;
};
