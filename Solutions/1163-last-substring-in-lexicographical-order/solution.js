/**
 * @param {string} s
 * @return {string}
 */
var lastSubstring = function(s) {
    const n = s.length;
    let i = 0, j = 1, k = 0;

    while (j + k < n) {
        const a = s.charCodeAt(i + k);
        const b = s.charCodeAt(j + k);
        if (a === b) {
            k++;
        } else if (a > b) {
            j += k + 1;
            k = 0;
        } else {
            i = Math.max(i + k + 1, j);
            j = i + 1;
            k = 0;
        }
    }
    return s.slice(i);
};
