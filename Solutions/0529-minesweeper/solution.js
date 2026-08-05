/**
 * @param {character[][]} board
 * @param {number[]} click
 * @return {character[][]}
 */
// if the clicked cell is a mine ('M'), reveal it as 'X'
var updateBoard = function(board, click) {
    const m = board.length;
    const n = board[0].length;
    const [cr, cc] = click;

    if (board[cr][cc] === 'M') {
        board[cr][cc] = 'X';
        return board;
    }

    const dirs = [
        [-1, -1], [-1, 0], [-1, 1],
        [0, -1],           [0, 1],
        [1, -1],  [1, 0],  [1, 1],
    ];

    const dfs = (r, c) => {
        let mines = 0;
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] === 'M') {
                mines++;
            }
        }

        if (mines > 0) {
            board[r][c] = String(mines);
            return;
        }

        board[r][c] = 'B';
        for (const [dr, dc] of dirs) {
            const nr = r + dr;
            const nc = c + dc;
            if (nr >= 0 && nr < m && nc >= 0 && nc < n && board[nr][nc] === 'E') {
                dfs(nr, nc);
            }
        }
    };

    dfs(cr, cc);
    return board;
};
