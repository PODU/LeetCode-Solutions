/**
 * @param {number[][]} ghosts
 * @param {number[]} target
 * @return {boolean}
 */
var escapeGhosts = function(ghosts, target) {
    const myDist = Math.abs(target[0]) + Math.abs(target[1]);

    for (const [gx, gy] of ghosts) {
        const ghostDist = Math.abs(target[0] - gx) + Math.abs(target[1] - gy);
        if (ghostDist <= myDist) return false;
    }

    return true;
};
