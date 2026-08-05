/**
 * @param {string} key
 * @param {string} message
 * @return {string}
 */
// build the substitution table from the first appearances of the 26 letters in
var decodeMessage = function(key, message) {
    const map = new Map();
    let next = 0;
    for (const ch of key) {
        if (ch !== ' ' && !map.has(ch)) { map.set(ch, String.fromCharCode(97 + next)); next++; }
    }
    let out = '';
    for (const ch of message) out += ch === ' ' ? ' ' : map.get(ch);
    return out;
};
