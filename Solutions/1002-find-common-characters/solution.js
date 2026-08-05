/**
 * @param {string[]} words
 * @return {string[]}
 */
// per-letter minimum count across all words; emit each letter that
var commonChars = function(words) {
    const min = new Array(26).fill(Infinity);
    const cur = new Array(26);

    for (const w of words) {
        cur.fill(0);
        for (let i = 0; i < w.length; i++) cur[w.charCodeAt(i) - 97]++;
        for (let c = 0; c < 26; c++) {
            if (cur[c] < min[c]) min[c] = cur[c];
        }
    }

    const out = [];
    for (let c = 0; c < 26; c++) {
        for (let i = 0; i < min[c]; i++) {
            out.push(String.fromCharCode(97 + c));
        }
    }
    return out;
};
