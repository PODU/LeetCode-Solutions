/**
 * @param {number[][]} tiles
 * @param {number} carpetLen
 * @return {number}
 */
// it is always optimal to align the carpet's left edge with the left edge
var maximumWhiteTiles = function(tiles, carpetLen) {
    tiles.sort((a, b) => a[0] - b[0]);
    const n = tiles.length;
    const prefix = new Array(n + 1).fill(0);
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + (tiles[i][1] - tiles[i][0] + 1);

    let ans = 0, j = 0;
    for (let i = 0; i < n; i++) {
        const end = tiles[i][0] + carpetLen - 1;
        while (j < n && tiles[j][1] <= end) j++;
        let cover = prefix[j] - prefix[i];
        // range j partially covered (if it starts within reach)
        if (j < n && tiles[j][0] <= end) cover += end - tiles[j][0] + 1;
        if (cover > ans) ans = cover;
    }
    return ans;
};
