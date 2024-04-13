/**
 * @param {number[][]} triplets
 * @param {number[]} target
 * @return {boolean}
 */
var mergeTriplets = function(triplets, target) {
    const [x, y, z] = target;
    let a = 0, b = 0, c = 0;
    for (const [ta, tb, tc] of triplets) {
        if (ta <= x && tb <= y && tc <= z) {
            if (ta > a) a = ta;
            if (tb > b) b = tb;
            if (tc > c) c = tc;
        }
    }
    return a === x && b === y && c === z;
};
