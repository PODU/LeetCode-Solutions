/**
 * @param {character[][]} grid
 * @return {number}
 */
// BFS over (box, playerSide) states counting pushes; between
var minPushBox = function(grid) {
    const m = grid.length;
    const n = grid[0].length;
    let box, player, target;
    for (let r = 0; r < m; r++) {
        for (let c = 0; c < n; c++) {
            if (grid[r][c] === 'B') box = r * n + c;
            else if (grid[r][c] === 'S') player = r * n + c;
            else if (grid[r][c] === 'T') target = r * n + c;
        }
    }

    const floor = (r, c) =>
        r >= 0 && r < m && c >= 0 && c < n && grid[r][c] !== '#';

    // can the player walk from `from` to `to` with the box at `boxAt`?
    const canReach = (from, to, boxAt) => {
        if (from === to) return true;
        const seen = new Uint8Array(m * n);
        seen[from] = 1;
        const queue = [from];
        for (let qi = 0; qi < queue.length; qi++) {
            const cur = queue[qi];
            const r = Math.floor(cur / n), c = cur % n;
            for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
                const nr = r + dr, nc = c + dc;
                const np = nr * n + nc;
                if (!floor(nr, nc) || np === boxAt || seen[np]) continue;
                if (np === to) return true;
                seen[np] = 1;
                queue.push(np);
            }
        }
        return false;
    };

    const seen = new Set([box + ',' + player]);
    let frontier = [[box, player]];
    let pushes = 0;

    while (frontier.length > 0) {
        const next = [];
        for (const [b, p] of frontier) {
            if (b === target) return pushes;
            const br = Math.floor(b / n), bc = b % n;
            for (const [dr, dc] of [[1,0],[-1,0],[0,1],[0,-1]]) {
                const nbr = br + dr, nbc = bc + dc; // box destination
                const pr = br - dr, pc = bc - dc; // player must stand here
                if (!floor(nbr, nbc) || !floor(pr, pc)) continue;
                const nb = nbr * n + nbc;
                const pushFrom = pr * n + pc;
                const key = nb + ',' + b; // player ends on old box cell
                if (seen.has(key)) continue;
                if (!canReach(p, pushFrom, b)) continue;
                seen.add(key);
                next.push([nb, b]);
            }
        }
        frontier = next;
        pushes++;
    }
    return -1;
};
