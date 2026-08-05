/**
 * @param {string} sentence
 * @return {boolean}
 */
// split into words and check that each word's last character equals the next word's first
var isCircularSentence = function(sentence) {
    const words = sentence.split(' ');
    const m = words.length;
    for (let i = 0; i < m; i++) {
        const cur = words[i], nxt = words[(i + 1) % m];
        if (cur[cur.length - 1] !== nxt[0]) return false;
    }
    return true;
};
