/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var constructArray = function(n, k) {
    const res = [];
    let lo = 1;
    let hi = k + 1;
    while (lo <= hi) {
        res.push(lo++);
        if (lo <= hi) res.push(hi--);
    }
    for (let v = k + 2; v <= n; v++) {
        res.push(v);
    }
    return res;
};
