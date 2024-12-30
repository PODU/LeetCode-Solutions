/**
 * @param {number[][]} grid
 * @return {boolean}
 */
var isPossibleToCutPath = function(grid) {
    const m = grid.length, n = grid[0].length;

    const findPath = () => {
        const vis = Array.from({ length: m }, () => new Uint8Array(n));
        const parent = new Int32Array(m * n).fill(-1);
        const stack = [0];
        vis[0][0] = 1;
        while (stack.length) {
            const key = stack.pop();
            const r = (key / n) | 0, c = key % n;
            if (r === m - 1 && c === n - 1) {
                const path = [];
                let cur = key;
                while (cur !== 0) { path.push(cur); cur = parent[cur]; }
                return path;
            }
            const nbrs = [[r + 1, c], [r, c + 1]];
            for (const [nr, nc] of nbrs) {
                if (nr < m && nc < n && grid[nr][nc] === 1 && !vis[nr][nc]) {
                    vis[nr][nc] = 1;
                    parent[nr * n + nc] = key;
                    stack.push(nr * n + nc);
                }
            }
        }
        return null;
    };

    const canReach = () => {
        if (grid[0][0] === 0) return false;
        const vis = Array.from({ length: m }, () => new Uint8Array(n));
        const stack = [[0, 0]];
        vis[0][0] = 1;
        while (stack.length) {
            const [r, c] = stack.pop();
            if (r === m - 1 && c === n - 1) return true;
            const nbrs = [[r + 1, c], [r, c + 1]];
            for (const [nr, nc] of nbrs) {
                if (nr < m && nc < n && grid[nr][nc] === 1 && !vis[nr][nc]) {
                    vis[nr][nc] = 1;
                    stack.push([nr, nc]);
                }
            }
        }
        return false;
    };

    const path = findPath();
    if (!path) return true;
    for (const key of path) {
        if (key === 0 || key === m * n - 1) continue; // keep source and dest
        grid[(key / n) | 0][key % n] = 0;
    }
    return !canReach();
};
