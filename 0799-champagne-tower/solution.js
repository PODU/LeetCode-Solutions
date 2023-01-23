/**
 * @param {number} poured
 * @param {number} query_row
 * @param {number} query_glass
 * @return {number}
 */
var champagneTower = function(poured, query_row, query_glass) {
    let row = [poured];
    for (let r = 0; r < query_row; r++) {
        const next = new Array(r + 2).fill(0);
        for (let g = 0; g < row.length; g++) {
            const overflow = (row[g] - 1) / 2;
            if (overflow > 0) {
                next[g] += overflow;
                next[g + 1] += overflow;
            }
        }
        row = next;
    }
    return Math.min(1, row[query_glass]);
};
