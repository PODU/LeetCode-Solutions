/**
 * @param {CustomFunction} customfunction
 * @param {number} z
 * @return {number[][]}
 */
var findSolution = function(customfunction, z) {
    const out = [];
    let x = 1, y = 1000;
    while (x <= 1000 && y >= 1) {
        const v = customfunction.f(x, y);
        if (v === z) {
            out.push([x, y]);
            x++;
            y--;
        } else if (v < z) {
            x++;
        } else {
            y--;
        }
    }
    return out;
};
