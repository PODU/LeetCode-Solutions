/**
 * @param {Array} arr
 * @param {number} n
 * @return {Array}
 */
// recursively flatten. Elements that are arrays and still within the allowed depth are
var flat = function(arr, n) {
    const res = [];
    for (const x of arr) {
        if (Array.isArray(x) && n > 0) res.push(...flat(x, n - 1));
        else res.push(x);
    }
    return res;
};
