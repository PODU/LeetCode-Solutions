/**
 * @param {number} a
 * @param {number} b
 * @return {string}
 */
var strWithout3a3b = function(a, b) {
    const out = [];
    while (a > 0 || b > 0) {
        const len = out.length;
        const lastTwoA = len >= 2 && out[len - 1] === 'a' && out[len - 2] === 'a';
        const lastTwoB = len >= 2 && out[len - 1] === 'b' && out[len - 2] === 'b';

        if (a >= b && !lastTwoA && a > 0 || lastTwoB) {
            out.push('a');
            a--;
        } else {
            out.push('b');
            b--;
        }
    }
    return out.join('');
};
