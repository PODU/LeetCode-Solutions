/**
 * @param {string} s
 * @return {number}
 */
var minimumMoves = function(s) {
    let moves = 0, i = 0;
    while (i < s.length) {
        if (s[i] === 'X') { moves++; i += 3; }
        else i++;
    }
    return moves;
};
