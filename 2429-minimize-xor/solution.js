/**
 * @param {number} num1
 * @param {number} num2
 * @return {number}
 */
var minimizeXor = function(num1, num2) {
    let cnt = 0;
    for (let t = num2; t; t &= t - 1) cnt++; // popcount(num2)
    let x = 0;
    for (let b = 31; b >= 0 && cnt > 0; b--) {
        if (num1 & (1 << b)) { x |= (1 << b); cnt--; }
    }
    for (let b = 0; b <= 31 && cnt > 0; b++) {
        if (!(x & (1 << b))) { x |= (1 << b); cnt--; }
    }
    return x;
};
