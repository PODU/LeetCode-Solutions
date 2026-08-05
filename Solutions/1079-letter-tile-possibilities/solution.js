/**
 * @param {string} tiles
 * @return {number}
 */
var numTilePossibilities = function(tiles) {
    const counts = new Array(26).fill(0);
    for (const ch of tiles) counts[ch.charCodeAt(0) - 65]++;

    const dfs = () => {
        let total = 0;
        for (let c = 0; c < 26; c++) {
            if (counts[c] === 0) continue;
            counts[c]--;
            total += 1 + dfs();
            counts[c]++;
        }
        return total;
    };
    return dfs();
};
