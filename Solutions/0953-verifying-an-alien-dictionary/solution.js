/**
 * @param {string[]} words
 * @param {string} order
 * @return {boolean}
 */
// map each letter to its rank; compare each adjacent pair
var isAlienSorted = function(words, order) {
    const rank = new Array(26);
    for (let i = 0; i < 26; i++) rank[order.charCodeAt(i) - 97] = i;

    const leq = (a, b) => {
        const len = Math.min(a.length, b.length);
        for (let i = 0; i < len; i++) {
            const ra = rank[a.charCodeAt(i) - 97];
            const rb = rank[b.charCodeAt(i) - 97];
            if (ra < rb) return true;
            if (ra > rb) return false;
        }
        return a.length <= b.length;
    };

    for (let i = 1; i < words.length; i++) {
        if (!leq(words[i - 1], words[i])) return false;
    }
    return true;
};
