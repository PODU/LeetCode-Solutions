/**
 * @param {string} text
 * @return {string}
 */
// count total spaces and split words. Distribute spaces evenly
var reorderSpaces = function(text) {
    let spaces = 0;
    for (const c of text) if (c === ' ') spaces++;
    const words = text.split(/\s+/).filter(Boolean);
    if (words.length === 1) return words[0] + ' '.repeat(spaces);
    const gap = Math.floor(spaces / (words.length - 1));
    const extra = spaces % (words.length - 1);
    return words.join(' '.repeat(gap)) + ' '.repeat(extra);
};
