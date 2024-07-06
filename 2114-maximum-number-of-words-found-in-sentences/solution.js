/**
 * @param {string[]} sentences
 * @return {number}
 */
// words are single-space separated, so a sentence's word count is one more
var mostWordsFound = function(sentences) {
    let mx = 0;
    for (const s of sentences) {
        let spaces = 0;
        for (let i = 0; i < s.length; i++) if (s[i] === ' ') spaces++;
        if (spaces + 1 > mx) mx = spaces + 1;
    }
    return mx;
};
