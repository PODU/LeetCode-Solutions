/**
 * @param {string} encodedText
 * @param {number} rows
 * @return {string}
 */
// the matrix has `rows` rows and cols = len/rows columns, filled row-wise
var decodeCiphertext = function(encodedText, rows) {
    const len = encodedText.length;
    if (len === 0) return '';
    const cols = len / rows;
    let res = '';
    for (let start = 0; start < cols; start++) {
        let r = 0, c = start;
        while (r < rows && c < cols) { res += encodedText[r * cols + c]; r++; c++; }
    }
    return res.replace(/ +$/, '');
};
