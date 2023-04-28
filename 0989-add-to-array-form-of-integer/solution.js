/**
 * @param {number[]} num
 * @param {number} k
 * @return {number[]}
 */
var addToArrayForm = function(num, k) {
    const out = [];
    let carry = k;
    for (let i = num.length - 1; i >= 0; i--) {
        carry += num[i];
        out.push(carry % 10);
        carry = Math.floor(carry / 10);
    }
    while (carry > 0) {
        out.push(carry % 10);
        carry = Math.floor(carry / 10);
    }
    return out.reverse();
};
