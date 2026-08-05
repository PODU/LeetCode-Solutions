/**
 * @param {string} s
 * @return {string}
 */
// each word carries its 1-indexed original position as its trailing
var sortSentence = function(s) {
    const words = s.split(' ');
    const res = new Array(words.length);
    for (const w of words) {
        const pos = w.charCodeAt(w.length - 1) - 49; // '1' -> 0
        res[pos] = w.slice(0, -1);
    }
    return res.join(' ');
};
