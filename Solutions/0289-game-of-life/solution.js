/**
 * @param {number[][]} board
 * @return {void} Do not return anything, modify board in-place instead.
 */
var gameOfLife = function(board) {
    const m = board.length;
    const n = board[0].length;

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            let live = 0;
            for (let di = -1; di <= 1; di++) {
                for (let dj = -1; dj <= 1; dj++) {
                    if (di === 0 && dj === 0) continue;
                    const ni = i + di;
                    const nj = j + dj;
                    if (ni >= 0 && ni < m && nj >= 0 && nj < n) {
                        live += board[ni][nj] & 1; // read original state (bit 0)
                    }
                }
            }

            const alive = board[i][j] & 1;
            const next = (alive && (live === 2 || live === 3)) || (!alive && live === 3) ? 1 : 0;
            board[i][j] |= next << 1;
        }
    }

    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            board[i][j] >>= 1;
        }
    }
};
