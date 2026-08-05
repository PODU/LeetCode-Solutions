/**
 * @param {number[][]} heights
 * @return {number}
 */
// dijkstra where a path's cost is the maximum absolute height
var minimumEffortPath = function(heights) {
    const m = heights.length, n = heights[0].length;
    const effort = Array.from({ length: m }, () => new Array(n).fill(Infinity));
    effort[0][0] = 0;
    // binary min-heap of [effort, r, c]
    const hp = [[0, 0, 0]];
    const push = item => {
        hp.push(item);
        let i = hp.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hp[p][0] <= hp[i][0]) break;
            [hp[p], hp[i]] = [hp[i], hp[p]]; i = p;
        }
    };
    const pop = () => {
        const top = hp[0], last = hp.pop();
        if (hp.length) {
            hp[0] = last;
            let i = 0;
            while (2 * i + 1 < hp.length) {
                let c = 2 * i + 1;
                if (c + 1 < hp.length && hp[c + 1][0] < hp[c][0]) c++;
                if (hp[i][0] <= hp[c][0]) break;
                [hp[i], hp[c]] = [hp[c], hp[i]]; i = c;
            }
        }
        return top;
    };
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    while (hp.length) {
        const [e, r, c] = pop();
        if (r === m - 1 && c === n - 1) return e;
        if (e > effort[r][c]) continue;
        for (const [dr, dc] of dirs) {
            const nr = r + dr, nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n) {
                const ne = Math.max(e, Math.abs(heights[nr][nc] - heights[r][c]));
                if (ne < effort[nr][nc]) {
                    effort[nr][nc] = ne;
                    push([ne, nr, nc]);
                }
            }
        }
    }
    return 0;
};
