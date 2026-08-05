/**
 * @param {string} s
 * @return {string}
 */
var modifyString = function(s) {
    const a = s.split('');
    for (let i = 0; i < a.length; i++) {
        if (a[i] === '?') {
            for (const c of 'abc') {
                if ((i > 0 && a[i - 1] === c) || (i + 1 < a.length && a[i + 1] === c)) continue;
                a[i] = c;
                break;
            }
        }
    }
    return a.join('');
};
