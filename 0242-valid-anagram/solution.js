/**
 * @param {string} s
 * @param {string} t
 * @return {boolean}
 */
var isAnagram = function(s, t) {
    if (s.length !== t.length) return false;

    const counts = new Int32Array(26);
    const base = 'a'.charCodeAt(0);

    for (let i = 0; i < s.length; i++) {
        counts[s.charCodeAt(i) - base]++;
        counts[t.charCodeAt(i) - base]--;
    }

    for (let i = 0; i < 26; i++) {
        if (counts[i] !== 0) return false;
    }

    return true;
};
