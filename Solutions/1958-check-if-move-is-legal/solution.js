/**
 * @param {character[][]} board
 * @param {number} rMove
 * @param {number} cMove
 * @param {character} color
 * @return {boolean}
 */
var checkMove = function(board, rMove, cMove, color) {
    const opp = color === 'W' ? 'B' : 'W';
    const dirs = [[-1,-1],[-1,0],[-1,1],[0,-1],[0,1],[1,-1],[1,0],[1,1]];
    for (const [dr, dc] of dirs) {
        let r = rMove + dr, c = cMove + dc, mid = 0;
        while (r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] === opp) {
            r += dr; c += dc; mid++;
        }
        if (mid >= 1 && r >= 0 && r < 8 && c >= 0 && c < 8 && board[r][c] === color) return true;
    }
    return false;
};
