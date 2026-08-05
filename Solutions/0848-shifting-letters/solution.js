/**
 * @param {string} s
 * @param {number[]} shifts
 * @return {string}
 */
var shiftingLetters = function(s, shifts) {
    const n = s.length;
    const out = new Array(n);
    let acc = 0;
    for (let i = n - 1; i >= 0; i--) {
        acc = (acc + shifts[i]) % 26;
        out[i] = String.fromCharCode(97 + ((s.charCodeAt(i) - 97 + acc) % 26));
    }
    return out.join('');
};
