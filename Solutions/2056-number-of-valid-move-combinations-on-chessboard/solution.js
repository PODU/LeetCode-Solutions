/**
 * @param {string[]} pieces
 * @param {number[][]} positions
 * @return {number}
 */
var countCombinations = function(pieces, positions) {
    const dirs = {
        rook: [[1, 0], [-1, 0], [0, 1], [0, -1]],
        bishop: [[1, 1], [1, -1], [-1, 1], [-1, -1]],
        queen: [[1, 0], [-1, 0], [0, 1], [0, -1], [1, 1], [1, -1], [-1, 1], [-1, -1]],
    };
    const genMoves = (piece, r, c) => {
        const res = [[[r, c]]]; // stay in place
        for (const [dr, dc] of dirs[piece]) {
            let nr = r, nc = c;
            const path = [[r, c]];
            while (true) {
                nr += dr; nc += dc;
                if (nr < 1 || nr > 8 || nc < 1 || nc > 8) break;
                path.push([nr, nc]);
                res.push(path.slice());
            }
        }
        return res;
    };
    const moves = positions.map((p, i) => genMoves(pieces[i], p[0], p[1]));

    const valid = (sel) => {
        let maxT = 0;
        for (const m of sel) if (m.length > maxT) maxT = m.length;
        for (let t = 0; t < maxT; t++) {
            const occ = new Set();
            for (const m of sel) {
                const pos = m[Math.min(t, m.length - 1)];
                const key = pos[0] * 8 + pos[1];
                if (occ.has(key)) return false;
                occ.add(key);
            }
        }
        return true;
    };

    let count = 0;
    const sel = [];
    const bt = (i) => {
        if (i === moves.length) { if (valid(sel)) count++; return; }
        for (const m of moves[i]) { sel.push(m); bt(i + 1); sel.pop(); }
    };
    bt(0);
    return count;
};
