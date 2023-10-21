/**
 * @param {number[]} target
 * @param {number[]} arr
 * @return {boolean}
 */
// sort both and compare
var canBeEqual = function(target, arr) {
    const a = [...target].sort((x, y) => x - y);
    const b = [...arr].sort((x, y) => x - y);
    return a.every((v, i) => v === b[i]);
};
