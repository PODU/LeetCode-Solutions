/**
 * @param {number} a
 * @param {number} b
 * @param {number} c
 * @return {string}
 */
// greedy — always append the most plentiful letter unless it
var longestDiverseString = function(a, b, c) {
    const counts = [[a, 'a'], [b, 'b'], [c, 'c']];
    let out = '';

    for (;;) {
        counts.sort((x, y) => y[0] - x[0]);
        let placed = false;
        for (const entry of counts) {
            if (entry[0] === 0) continue;
            const ch = entry[1];
            const len = out.length;
            if (len >= 2 && out[len - 1] === ch && out[len - 2] === ch) continue;
            out += ch;
            entry[0]--;
            placed = true;
            break;
        }
        if (!placed) return out;
    }
};
