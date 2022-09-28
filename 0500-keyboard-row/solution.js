/**
 * @param {string[]} words
 * @return {string[]}
 */
// map every letter to the index of its QWERTY keyboard row
var findWords = function(words) {
    const rows = ['qwertyuiop', 'asdfghjkl', 'zxcvbnm'];
    const rowOf = new Array(26);
    for (let r = 0; r < rows.length; r++) {
        for (const ch of rows[r]) {
            rowOf[ch.charCodeAt(0) - 97] = r;
        }
    }
    const result = [];
    for (const word of words) {
        const lower = word.toLowerCase();
        const target = rowOf[lower.charCodeAt(0) - 97];
        let ok = true;
        for (let i = 1; i < lower.length; i++) {
            if (rowOf[lower.charCodeAt(i) - 97] !== target) {
                ok = false;
                break;
            }
        }
        if (ok) result.push(word);
    }
    return result;
};
