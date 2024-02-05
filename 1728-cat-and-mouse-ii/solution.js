/**
 * @param {string[]} grid
 * @param {number} catJump
 * @param {number} mouseJump
 * @return {boolean}
 */
var canMouseWin = function(grid, catJump, mouseJump) {
    const R = grid.length, C = grid[0].length;
    const N = R * C;
    const id = (r, c) => r * C + c;
    const isWall = new Uint8Array(N);
    const cells = [];
    let food = -1, mouse = -1, cat = -1;
    for (let r = 0; r < R; r++) {
        for (let c = 0; c < C; c++) {
            const ch = grid[r][c];
            if (ch === '#') { isWall[id(r, c)] = 1; continue; }
            cells.push(id(r, c));
            if (ch === 'F') food = id(r, c);
            else if (ch === 'M') mouse = id(r, c);
            else if (ch === 'C') cat = id(r, c);
        }
    }
    const dirs = [[1, 0], [-1, 0], [0, 1], [0, -1]];
    const reach = (jump) => {
        const res = new Array(N);
        for (const cell of cells) {
            const r = (cell / C) | 0, c = cell % C;
            const list = [cell];
            for (const [dr, dc] of dirs) {
                for (let s = 1; s <= jump; s++) {
                    const nr = r + dr * s, nc = c + dc * s;
                    if (nr < 0 || nr >= R || nc < 0 || nc >= C) break;
                    if (isWall[id(nr, nc)]) break;
                    list.push(id(nr, nc));
                }
            }
            res[cell] = list;
        }
        return res;
    };
    const mReach = reach(mouseJump), cReach = reach(catJump);

    const MOUSE = 1, CAT = 2;
    const S = N * N * 2;
    const result = new Int8Array(S); // 0 = unknown
    const degree = new Int32Array(S);
    const sidx = (m, c, t) => (m * N + c) * 2 + t;

    const q = [];
    for (const m of cells) {
        for (const c of cells) {
            for (let t = 0; t < 2; t++) {
                const s = sidx(m, c, t);
                if (m === c) { result[s] = CAT; q.push(s); continue; }
                if (c === food) { result[s] = CAT; q.push(s); continue; }
                if (m === food) { result[s] = MOUSE; q.push(s); continue; }
                degree[s] = t === 0 ? mReach[m].length : cReach[c].length;
            }
        }
    }

    while (q.length) {
        const s = q.pop();
        const w = result[s];
        const t = s & 1;
        const c = (s >> 1) % N;
        const m = ((s >> 1) / N) | 0;
        // t==0 (mouse to move) => cat just moved into c: preds (m, c2, 1), c2 in cReach[c]
        // t==1 (cat to move)   => mouse just moved into m: preds (m2, c, 0), m2 in mReach[m]
        const preds = t === 0
            ? cReach[c].map((c2) => sidx(m, c2, 1))
            : mReach[m].map((m2) => sidx(m2, c, 0));
        for (const p of preds) {
            if (result[p] !== 0) continue;
            const player = (p & 1) === 0 ? MOUSE : CAT;
            if (w === player) {
                result[p] = player;
                q.push(p);
            } else if (--degree[p] === 0) {
                result[p] = player === MOUSE ? CAT : MOUSE;
                q.push(p);
            }
        }
    }

    return result[sidx(mouse, cat, 0)] === MOUSE;
};
