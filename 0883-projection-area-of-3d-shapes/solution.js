/**
 * @param {number[][]} grid
 * @return {number}
 */
var projectionArea = function(grid) {
    const n = grid.length;
    let area = 0;
    const colMax = new Array(n).fill(0);

    for (let i = 0; i < n; i++) {
        let rowMax = 0;
        for (let j = 0; j < n; j++) {
            const v = grid[i][j];
            if (v > 0) area++; // top
            if (v > rowMax) rowMax = v;
            if (v > colMax[j]) colMax[j] = v;
        }
        area += rowMax; // front
    }
    for (let j = 0; j < n; j++) area += colMax[j]; // side
    return area;
};
