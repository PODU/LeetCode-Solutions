/**
 * @param {number[][]} matrix
 */
var NumMatrix = function(matrix) {
    const rows = matrix.length;
    const cols = rows > 0 ? matrix[0].length : 0;
    this.prefix = [];
    for (let i = 0; i <= rows; i++) {
        this.prefix.push(new Array(cols + 1).fill(0));
    }
    for (let i = 0; i < rows; i++) {
        for (let j = 0; j < cols; j++) {
            this.prefix[i + 1][j + 1] =
                matrix[i][j] +
                this.prefix[i][j + 1] +
                this.prefix[i + 1][j] -
                this.prefix[i][j];
        }
    }
};

/**
 * @param {number} row1
 * @param {number} col1
 * @param {number} row2
 * @param {number} col2
 * @return {number}
 */
NumMatrix.prototype.sumRegion = function(row1, col1, row2, col2) {
    return (
        this.prefix[row2 + 1][col2 + 1] -
        this.prefix[row1][col2 + 1] -
        this.prefix[row2 + 1][col1] +
        this.prefix[row1][col1]
    );
};

