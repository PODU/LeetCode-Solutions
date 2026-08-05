/**
 * @param {string} s
 * @return {string}
 */
var sortString = function(s) {
    const counts = new Array(26).fill(0);
    for (const ch of s) counts[ch.charCodeAt(0) - 97]++;

    let out = '';
    let remaining = s.length;
    while (remaining > 0) {
        for (let i = 0; i < 26; i++) {
            if (counts[i] > 0) {
                out += String.fromCharCode(97 + i);
                counts[i]--;
                remaining--;
            }
        }
        for (let i = 25; i >= 0; i--) {
            if (counts[i] > 0) {
                out += String.fromCharCode(97 + i);
                counts[i]--;
                remaining--;
            }
        }
    }
    return out;
};
