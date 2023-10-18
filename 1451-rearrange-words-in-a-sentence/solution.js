/**
 * @param {string} text
 * @return {string}
 */
var arrangeWords = function(text) {
    const words = text.toLowerCase().split(' ');
    words.sort((a, b) => a.length - b.length); // V8 sort is stable
    const out = words.join(' ');
    return out[0].toUpperCase() + out.slice(1);
};
