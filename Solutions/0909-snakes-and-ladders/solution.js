/**
 * @param {number[][]} board
 * @return {number}
 */
// BFS over squares 1..n^2. Convert square number to (row, col)
var snakesAndLadders = function(board) {
    const n = board.length;
    const target = n * n;

    const valueAt = (square) => {
        const idx = square - 1;
        const rowFromBottom = Math.floor(idx / n);
        const r = n - 1 - rowFromBottom;
        const cInRow = idx % n;
        const c = rowFromBottom % 2 === 0 ? cInRow : n - 1 - cInRow;
        return board[r][c];
    };

    const visited = new Uint8Array(target + 1);
    visited[1] = 1;
    let frontier = [1];
    let rolls = 0;

    while (frontier.length > 0) {
        const next = [];
        for (const sq of frontier) {
            if (sq === target) return rolls;
            for (let die = 1; die <= 6 && sq + die <= target; die++) {
                let dest = sq + die;
                const jump = valueAt(dest);
                if (jump !== -1) dest = jump;
                if (!visited[dest]) {
                    visited[dest] = 1;
                    next.push(dest);
                }
            }
        }
        frontier = next;
        rolls++;
    }
    return -1;
};
