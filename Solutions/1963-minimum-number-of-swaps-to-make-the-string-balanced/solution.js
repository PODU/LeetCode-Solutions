/**
 * @param {string} s
 * @return {number}
 */
// scan tracking balance (+1 for '[', -1 for ']'). Every time the balance
var minSwaps = function(s) {
    let bal = 0, mismatch = 0;
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '[') bal++;
        else if (bal > 0) bal--;
        else mismatch++;
    }
    return (mismatch + 1) >> 1;
};
