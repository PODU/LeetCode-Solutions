/**
 * @param {number} n
 * @return {number}
 */
// with m moves and two eggs the maximum number of floors that can be
var twoEggDrop = function(n) {
    let m = 0;
    while (m * (m + 1) / 2 < n) m++;
    return m;
};
