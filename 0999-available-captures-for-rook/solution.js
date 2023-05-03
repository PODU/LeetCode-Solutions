/**
 * @param {character[][]} board
 * @return {number}
 */
var numRookCaptures = function(board) {
    let rr = 0, rc = 0;
    outer:
    for (let r = 0; r < 8; r++) {
        for (let c = 0; c < 8; c++) {
            if (board[r][c] === 'R') {
                rr = r;
                rc = c;
                break outer;
            }
        }
    }

    const DR = [1, -1, 0, 0];
    const DC = [0, 0, 1, -1];
    let captures = 0;
    for (let d = 0; d < 4; d++) {
        let r = rr + DR[d], c = rc + DC[d];
        while (r >= 0 && r < 8 && c >= 0 && c < 8) {
            if (board[r][c] === 'B') break;
            if (board[r][c] === 'p') {
                captures++;
                break;
            }
            r += DR[d];
            c += DC[d];
        }
    }
    return captures;
};
