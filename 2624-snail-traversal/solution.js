/**
 * @param {number} rowsCount
 * @param {number} colsCount
 * @return {Array<Array<number>>}
 */
Array.prototype.snail = function(rowsCount, colsCount) {
    if (this.length !== rowsCount * colsCount) return [];
    const grid = Array.from({ length: rowsCount }, () => new Array(colsCount));
    let idx = 0;
    for (let c = 0; c < colsCount; c++) {
        if (c % 2 === 0) {
            for (let r = 0; r < rowsCount; r++) grid[r][c] = this[idx++];
        } else {
            for (let r = rowsCount - 1; r >= 0; r--) grid[r][c] = this[idx++];
        }
    }
    return grid;
};
