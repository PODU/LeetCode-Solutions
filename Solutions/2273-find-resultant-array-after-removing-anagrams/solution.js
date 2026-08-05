/**
 * @param {string[]} words
 * @return {string[]}
 */
var removeAnagrams = function(words) {
    const sig = (w) => w.split('').sort().join('');
    const res = [];
    let prev = null;
    for (const w of words) {
        const s = sig(w);
        if (s !== prev) { res.push(w); prev = s; }
    }
    return res;
};
