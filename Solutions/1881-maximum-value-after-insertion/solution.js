/**
 * @param {string} n
 * @param {number} x
 * @return {string}
 */
// for a positive number, insert x just before the first digit smaller
var maxValue = function(n, x) {
    const negative = n[0] === '-';
    const start = negative ? 1 : 0;
    let pos = n.length; // default append
    for (let i = start; i < n.length; i++) {
        const d = n.charCodeAt(i) - 48;
        if ((!negative && d < x) || (negative && d > x)) { pos = i; break; }
    }
    return n.slice(0, pos) + x + n.slice(pos);
};
