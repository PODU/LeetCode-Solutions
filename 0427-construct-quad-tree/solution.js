/**
 * @param {number[][]} grid
 * @return {Node}
 */
var construct = function(grid) {
    const build = (row, col, size) => {
        const first = grid[row][col];
        let uniform = true;
        for (let r = row; r < row + size && uniform; r++) {
            for (let c = col; c < col + size; c++) {
                if (grid[r][c] !== first) {
                    uniform = false;
                    break;
                }
            }
        }

        if (uniform) {
            return new Node(first === 1, true, null, null, null, null);
        }

        const half = size / 2;
        return new Node(
            true,
            false,
            build(row, col, half),
            build(row, col + half, half),
            build(row + half, col, half),
            build(row + half, col + half, half)
        );
    };

    return build(0, 0, grid.length);
};
