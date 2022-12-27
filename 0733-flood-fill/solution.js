/**
 * @param {number[][]} image
 * @param {number} sr
 * @param {number} sc
 * @param {number} color
 * @return {number[][]}
 */
var floodFill = function(image, sr, sc, color) {
    const original = image[sr][sc];
    if (original === color) return image;

    const m = image.length;
    const n = image[0].length;

    const dfs = (r, c) => {
        if (r < 0 || r >= m || c < 0 || c >= n) return;
        if (image[r][c] !== original) return;
        image[r][c] = color;
        dfs(r + 1, c);
        dfs(r - 1, c);
        dfs(r, c + 1);
        dfs(r, c - 1);
    };

    dfs(sr, sc);
    return image;
};
