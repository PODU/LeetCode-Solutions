/**
 * @param {string} text
 * @param {string} brokenLetters
 * @return {number}
 */
var canBeTypedWords = function(text, brokenLetters) {
    const broken = new Array(26).fill(false);
    for (const ch of brokenLetters) broken[ch.charCodeAt(0) - 97] = true;
    let count = 0;
    for (const word of text.split(' ')) {
        let ok = true;
        for (let i = 0; i < word.length; i++) {
            if (broken[word.charCodeAt(i) - 97]) { ok = false; break; }
        }
        if (ok) count++;
    }
    return count;
};
