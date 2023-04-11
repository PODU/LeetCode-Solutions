/**
 * @param {string[]} strs
 * @return {number}
 */
// greedy left-to-right. Keep `settled[r]` = true when row r is
var minDeletionSize = function(strs) {
    const rows = strs.length;
    const cols = strs[0].length;
    const settled = new Array(rows - 1).fill(false);
    let deletions = 0;

    for (let c = 0; c < cols; c++) {
        let ok = true;
        for (let r = 0; r + 1 < rows; r++) {
            if (!settled[r] && strs[r][c] > strs[r + 1][c]) {
                ok = false;
                break;
            }
        }
        if (!ok) {
            deletions++;
            continue;
        }
        for (let r = 0; r + 1 < rows; r++) {
            if (strs[r][c] < strs[r + 1][c]) settled[r] = true;
        }
    }
    return deletions;
};
