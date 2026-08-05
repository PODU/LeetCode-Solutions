/**
 * @param {string} s
 * @param {string} locked
 * @return {boolean}
 */
var canBeValid = function(s, locked) {
    const n = s.length;
    if (n % 2 === 1) return false;
    let bal = 0;
    for (let i = 0; i < n; i++) {
        if (s[i] === '(' || locked[i] === '0') bal++; else bal--;
        if (bal < 0) return false;
    }
    bal = 0;
    for (let i = n - 1; i >= 0; i--) {
        if (s[i] === ')' || locked[i] === '0') bal++; else bal--;
        if (bal < 0) return false;
    }
    return true;
};
