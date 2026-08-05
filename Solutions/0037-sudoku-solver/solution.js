/**
 * @param {character[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var solveSudoku = function(board) {
    const rows = new Int16Array(9);
    const cols = new Int16Array(9);
    const boxes = new Int16Array(9);

    const boxIndex = (r, c) => ((r / 3) | 0) * 3 + ((c / 3) | 0);

    // seed masks from the given clues
    for (let r = 0; r < 9; r++) {
        for (let c = 0; c < 9; c++) {
            const ch = board[r][c];
            if (ch !== '.') {
                const bit = 1 << (ch.charCodeAt(0) - 48); // '0' === 48
                rows[r] |= bit;
                cols[c] |= bit;
                boxes[boxIndex(r, c)] |= bit;
            }
        }
    }

    const backtrack = (pos) => {
        if (pos === 81) return true;
        const r = (pos / 9) | 0;
        const c = pos % 9;
        if (board[r][c] !== '.') return backtrack(pos + 1);

        const b = boxIndex(r, c);
        const used = rows[r] | cols[c] | boxes[b];
        for (let d = 1; d <= 9; d++) {
            const bit = 1 << d;
            if (used & bit) continue;
            board[r][c] = String.fromCharCode(48 + d);
            rows[r] |= bit;
            cols[c] |= bit;
            boxes[b] |= bit;

            if (backtrack(pos + 1)) return true;

            board[r][c] = '.';
            rows[r] &= ~bit;
            cols[c] &= ~bit;
            boxes[b] &= ~bit;
        }
        return false;
    };

    backtrack(0);
};
