/**
 * @param {string} target
 * @return {string}
 */
// compute (row, col) per letter; between letters emit Up and Left
var alphabetBoardPath = function(target) {
    let r = 0, c = 0;
    let out = '';
    for (const ch of target) {
        const code = ch.charCodeAt(0) - 97;
        const nr = Math.floor(code / 5);
        const nc = code % 5;
        while (nr < r) { out += 'U'; r--; }
        while (nc < c) { out += 'L'; c--; }
        while (nc > c) { out += 'R'; c++; }
        while (nr > r) { out += 'D'; r++; }
        out += '!';
    }
    return out;
};
