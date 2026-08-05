/**
 * @param {string} word
 * @return {boolean}
 */
var equalFrequency = function(word) {
    const cnt = new Array(26).fill(0);
    for (const ch of word) cnt[ch.charCodeAt(0) - 97]++;
    for (let i = 0; i < 26; i++) {
        if (cnt[i] === 0) continue;
        cnt[i]--;
        const nonzero = cnt.filter(c => c > 0);
        if (nonzero.every(c => c === nonzero[0])) return true;
        cnt[i]++;
    }
    return false;
};
