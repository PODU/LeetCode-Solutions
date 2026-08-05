/**
 * @param {string} blocks
 * @param {number} k
 * @return {number}
 */
// any length-k window needs its white blocks recolored. Slide a size-k window and
var minimumRecolors = function(blocks, k) {
    let white = 0;
    for (let i = 0; i < k; i++) if (blocks[i] === 'W') white++;
    let best = white;
    for (let i = k; i < blocks.length; i++) {
        if (blocks[i] === 'W') white++;
        if (blocks[i - k] === 'W') white--;
        best = Math.min(best, white);
    }
    return best;
};
