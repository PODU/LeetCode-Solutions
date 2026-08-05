/**
 * @param {number[]} tops
 * @param {number[]} bottoms
 * @return {number}
 */
var minDominoRotations = function(tops, bottoms) {
    const n = tops.length;

    const check = (target) => {
        let rotTop = 0, rotBottom = 0;
        for (let i = 0; i < n; i++) {
            if (tops[i] !== target && bottoms[i] !== target) return Infinity;
            if (tops[i] !== target) rotTop++; // rotate to put target on top
            if (bottoms[i] !== target) rotBottom++; // rotate to put target on bottom
        }
        return Math.min(rotTop, rotBottom);
    };

    const best = Math.min(check(tops[0]), check(bottoms[0]));
    return best === Infinity ? -1 : best;
};
