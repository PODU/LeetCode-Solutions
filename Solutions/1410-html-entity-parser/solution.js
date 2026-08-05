/**
 * @param {string} text
 * @return {string}
 */
// one regex pass with a lookup map (replacements are never
var entityParser = function(text) {
    const map = {
        '&quot;': '"',
        '&apos;': "'",
        '&amp;': '&',
        '&gt;': '>',
        '&lt;': '<',
        '&frasl;': '/',
    };
    return text.replace(/&(quot|apos|amp|gt|lt|frasl);/g, (m) => map[m]);
};
