/**
 * @param {string[]} words
 * @param {string} chars
 * @return {number}
 */
var countCharacters = function(words, chars) {
    const avail = new Array(26).fill(0);
    for (const ch of chars) avail[ch.charCodeAt(0) - 97]++;

    let total = 0;
    const need = new Array(26);
    for (const w of words) {
        need.fill(0);
        let ok = true;
        for (let i = 0; i < w.length; i++) {
            const c = w.charCodeAt(i) - 97;
            if (++need[c] > avail[c]) {
                ok = false;
                break;
            }
        }
        if (ok) total += w.length;
    }
    return total;
};
