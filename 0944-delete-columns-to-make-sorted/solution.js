/**
 * @param {string[]} strs
 * @return {number}
 */
// for each column scan rows; count a deletion if any pair descends
var minDeletionSize = function(strs) {
    const rows = strs.length;
    const cols = strs[0].length;
    let deletions = 0;
    for (let c = 0; c < cols; c++) {
        for (let r = 1; r < rows; r++) {
            if (strs[r][c] < strs[r - 1][c]) {
                deletions++;
                break;
            }
        }
    }
    return deletions;
};
