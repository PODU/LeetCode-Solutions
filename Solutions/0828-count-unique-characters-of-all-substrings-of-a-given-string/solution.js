/**
 * @param {string} s
 * @return {number}
 */
var uniqueLetterString = function(s) {
    const n = s.length;
    const prev = new Array(26).fill(-1);
    const last = new Array(26).fill(-1);
    let total = 0;

    for (let i = 0; i < n; i++) {
        const c = s.charCodeAt(i) - 65;
        if (last[c] !== -1) {
            total += (last[c] - prev[c]) * (i - last[c]);
        }
        prev[c] = last[c];
        last[c] = i;
    }

    for (let c = 0; c < 26; c++) {
        if (last[c] !== -1) {
            total += (last[c] - prev[c]) * (n - last[c]);
        }
    }

    return total;
};
