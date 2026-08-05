/**
 * @param {string[]} board
 * @return {boolean}
 */
var validTicTacToe = function(board) {
    let xCount = 0;
    let oCount = 0;
    for (const row of board) {
        for (const c of row) {
            if (c === 'X') xCount++;
            else if (c === 'O') oCount++;
        }
    }

    const wins = (mark) => {
        for (let i = 0; i < 3; i++) {
            if (board[i][0] === mark && board[i][1] === mark && board[i][2] === mark) return true;
            if (board[0][i] === mark && board[1][i] === mark && board[2][i] === mark) return true;
        }
        if (board[0][0] === mark && board[1][1] === mark && board[2][2] === mark) return true;
        if (board[0][2] === mark && board[1][1] === mark && board[2][0] === mark) return true;
        return false;
    };

    if (xCount !== oCount && xCount !== oCount + 1) return false;

    const xWins = wins('X');
    const oWins = wins('O');

    if (xWins && xCount !== oCount + 1) return false;
    if (oWins && xCount !== oCount) return false;
    if (xWins && oWins) return false;

    return true;
};
