/**
 * @param {number[][]} grid
 * @return {number}
 */
var minSwaps = function(grid) {
    const n = grid.length;
    const zeros = new Array(n); // trailing-zero count per row
    for (let i = 0; i < n; i++) {
        let z = 0;
        for (let j = n - 1; j >= 0 && grid[i][j] === 0; j--) z++;
        zeros[i] = z;
    }
    let swaps = 0;
    for (let i = 0; i < n; i++) {
        const need = n - 1 - i;
        let j = i;
        while (j < n && zeros[j] < need) j++;
        if (j === n) return -1;
        while (j > i) {
            zeros[j] = zeros[j - 1];
            j--;
            swaps++;
        }
        zeros[i] = -1; // consumed
    }
    return swaps;
};
