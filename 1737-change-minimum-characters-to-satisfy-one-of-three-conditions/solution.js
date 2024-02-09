/**
 * @param {string} a
 * @param {string} b
 * @return {number}
 */
// count letter frequencies in a and b. For conditions 1 and 2 (all of
var minCharacters = function(a, b) {
    const la = a.length, lb = b.length;
    const ca = new Array(26).fill(0), cb = new Array(26).fill(0);
    for (const ch of a) ca[ch.charCodeAt(0) - 97]++;
    for (const ch of b) cb[ch.charCodeAt(0) - 97]++;

    let best = Infinity;
    // condition 3: both single letter
    for (let c = 0; c < 26; c++) {
        best = Math.min(best, (la - ca[c]) + (lb - cb[c]));
    }
    // conditions 1 & 2: split at boundary d (letters < d on one side, >= d other)
    let prefA = 0, prefB = 0; // counts of chars with index < d
    for (let d = 1; d < 26; d++) {
        prefA += ca[d - 1];
        prefB += cb[d - 1];
        best = Math.min(best, (la - prefA) + prefB);
        // cond2: b all < d, a all >= d
        best = Math.min(best, (lb - prefB) + prefA);
    }
    return best;
};
