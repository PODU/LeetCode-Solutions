/**
 * @param {number[][]} isInfected
 * @return {number}
 */
var containVirus = function(isInfected) {
    const m = isInfected.length;
    const n = isInfected[0].length;
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    let totalWalls = 0;

    while (true) {
        const seen = Array.from({ length: m }, () => new Array(n).fill(false));
        const regions = []; // each: { cells: [[r,c]...], frontier: Set, walls: number }

        for (let i = 0; i < m; i++) {
            for (let j = 0; j < n; j++) {
                if (isInfected[i][j] === 1 && !seen[i][j]) {
                    const cells = [];
                    const frontier = new Set();
                    let walls = 0;
                    const stack = [[i, j]];
                    seen[i][j] = true;
                    while (stack.length) {
                        const [r, c] = stack.pop();
                        cells.push([r, c]);
                        for (const [dr, dc] of dirs) {
                            const nr = r + dr;
                            const nc = c + dc;
                            if (nr < 0 || nr >= m || nc < 0 || nc >= n) continue;
                            if (isInfected[nr][nc] === 1 && !seen[nr][nc]) {
                                seen[nr][nc] = true;
                                stack.push([nr, nc]);
                            } else if (isInfected[nr][nc] === 0) {
                                frontier.add(nr * n + nc);
                                walls++; // one wall per adjacency (0 cell may border region multiple times)
                            }
                        }
                    }
                    regions.push({ cells, frontier, walls });
                }
            }
        }

        if (regions.length === 0) break;

        // pick the region threatening the most uninfected cells
        let best = -1;
        for (let idx = 0; idx < regions.length; idx++) {
            if (best === -1 || regions[idx].frontier.size > regions[best].frontier.size) {
                best = idx;
            }
        }
        if (regions[best].frontier.size === 0) break; // nothing can spread

        totalWalls += regions[best].walls;

        for (const [r, c] of regions[best].cells) {
            isInfected[r][c] = 2;
        }

        // spread all other regions by one step
        for (let idx = 0; idx < regions.length; idx++) {
            if (idx === best) continue;
            for (const key of regions[idx].frontier) {
                const r = Math.floor(key / n);
                const c = key % n;
                isInfected[r][c] = 1;
            }
        }
    }

    return totalWalls;
};
