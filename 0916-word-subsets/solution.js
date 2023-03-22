/**
 * @param {string[]} words1
 * @param {string[]} words2
 * @return {string[]}
 */
// merge words2 into one requirement vector: per letter the MAX count
var wordSubsets = function(words1, words2) {
    const need = new Array(26).fill(0);
    const tmp = new Array(26);

    for (const w of words2) {
        tmp.fill(0);
        for (let i = 0; i < w.length; i++) tmp[w.charCodeAt(i) - 97]++;
        for (let c = 0; c < 26; c++) {
            if (tmp[c] > need[c]) need[c] = tmp[c];
        }
    }

    const out = [];
    for (const w of words1) {
        tmp.fill(0);
        for (let i = 0; i < w.length; i++) tmp[w.charCodeAt(i) - 97]++;
        let ok = true;
        for (let c = 0; c < 26; c++) {
            if (tmp[c] < need[c]) { ok = false; break; }
        }
        if (ok) out.push(w);
    }
    return out;
};
