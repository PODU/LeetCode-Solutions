/**
 * @param {string} s
 * @return {number}
 */
var minDeletions = function(s) {
    const freq = new Int32Array(26);
    for (let i = 0; i < s.length; i++) freq[s.charCodeAt(i) - 97]++;
    const used = new Set();
    let deletions = 0;
    for (let c = 0; c < 26; c++) {
        let f = freq[c];
        while (f > 0 && used.has(f)) { f--; deletions++; }
        if (f > 0) used.add(f);
    }
    return deletions;
};
