/**
 * @param {number} n
 * @return {number[][]}
 */
var generateMatrix = function(n) {
    const matrix = Array.from({ length: n }, () => new Array(n).fill(0));
    let top = 0, bottom = n - 1, left = 0, right = n - 1;
    let val = 1;

    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) matrix[top][c] = val++;
        top++;

        // right column, top -> bottom
        for (let r = top; r <= bottom; r++) matrix[r][right] = val++;
        right--;

        for (let c = right; c >= left; c--) matrix[bottom][c] = val++;
        bottom--;

        // left column, bottom -> top
        for (let r = bottom; r >= top; r--) matrix[r][left] = val++;
        left++;
    }

    return matrix;
};
