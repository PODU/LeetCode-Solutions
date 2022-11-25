/**
 * @param {string} moves
 * @return {boolean}
 */
var judgeCircle = function(moves) {
    let x = 0, y = 0;
    for (const move of moves) {
        if (move === 'U') y++;
        else if (move === 'D') y--;
        else if (move === 'R') x++;
        else x--;
    }
    return x === 0 && y === 0;
};
