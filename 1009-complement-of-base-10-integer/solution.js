/**
 * @param {number} n
 * @return {number}
 */
var bitwiseComplement = function(n) {
    if (n === 0) return 1;
    let mask = 1;
    while (mask < n) mask = mask * 2 + 1;
    return n ^ mask;
};
