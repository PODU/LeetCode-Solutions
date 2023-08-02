/**
 * @param {number[][]} moves
 * @return {string}
 */
// fill a 3x3 board (A first); check the 8 lines
var tictactoe = function(moves) {
    const board = Array.from({ length: 3 }, () => new Array(3).fill(''));
    moves.forEach(([r, c], i) => board[r][c] = i % 2 === 0 ? 'A' : 'B');

    const lines = [];
    for (let i = 0; i < 3; i++) {
        lines.push([board[i][0], board[i][1], board[i][2]]);
        lines.push([board[0][i], board[1][i], board[2][i]]);
    }
    lines.push([board[0][0], board[1][1], board[2][2]]);
    lines.push([board[0][2], board[1][1], board[2][0]]);

    for (const [a, b, c] of lines) {
        if (a !== '' && a === b && b === c) return a;
    }
    return moves.length === 9 ? 'Draw' : 'Pending';
};
