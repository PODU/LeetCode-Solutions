/**
 * @param {string} s
 * @return {number}
 */
var numberOfWays = function(s) {
    let c0 = 0, c1 = 0, c01 = 0, c10 = 0, c010 = 0, c101 = 0;
    for (const ch of s) {
        if (ch === '0') {
            c010 += c01;
            c10 += c1;
            c0++;
        } else {
            c101 += c10;
            c01 += c0;
            c1++;
        }
    }
    return c010 + c101;
};
