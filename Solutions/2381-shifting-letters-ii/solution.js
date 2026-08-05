/**
 * @param {string} s
 * @param {number[][]} shifts
 * @return {string}
 */
var shiftingLetters = function(s, shifts) {
    const n = s.length;
    const diff = new Array(n + 1).fill(0);
    for (const [start, end, dir] of shifts) {
        const d = dir === 1 ? 1 : -1;
        diff[start] += d;
        diff[end + 1] -= d;
    }
    const out = new Array(n);
    let acc = 0;
    for (let i = 0; i < n; i++) {
        acc += diff[i];
        const base = s.charCodeAt(i) - 97;
        const shifted = (((base + acc) % 26) + 26) % 26;
        out[i] = String.fromCharCode(97 + shifted);
    }
    return out.join('');
};
