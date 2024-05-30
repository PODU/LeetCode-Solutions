/**
 * @param {character[][]} board
 * @param {string} word
 * @return {boolean}
 */
// A valid placement fills an entire maximal run of non-blocked cells
var placeWordInCrossword = function(board, word) {
    const m = board.length, n = board[0].length, L = word.length;
    const fits = (cells) => {
        if (cells.length !== L) return false;
        let fwd = true, bwd = true;
        for (let i = 0; i < L; i++) {
            if (cells[i] !== ' ' && cells[i] !== word[i]) fwd = false;
            if (cells[i] !== ' ' && cells[i] !== word[L - 1 - i]) bwd = false;
        }
        return fwd || bwd;
    };
    const runs = [];
    for (let r = 0; r < m; r++) {
        let run = [];
        for (let c = 0; c < n; c++) {
            if (board[r][c] === '#') { if (run.length) runs.push(run); run = []; }
            else run.push(board[r][c]);
        }
        if (run.length) runs.push(run);
    }
    for (let c = 0; c < n; c++) {
        let run = [];
        for (let r = 0; r < m; r++) {
            if (board[r][c] === '#') { if (run.length) runs.push(run); run = []; }
            else run.push(board[r][c]);
        }
        if (run.length) runs.push(run);
    }
    for (const run of runs) if (fits(run)) return true;
    return false;
};
