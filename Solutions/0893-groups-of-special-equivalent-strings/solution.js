/**
 * @param {string[]} words
 * @return {number}
 */
// A group is characterized by the multiset of even-indexed chars
var numSpecialEquivGroups = function(words) {
    const groups = new Set();
    for (const w of words) {
        const even = [], odd = [];
        for (let i = 0; i < w.length; i++) {
            (i % 2 === 0 ? even : odd).push(w[i]);
        }
        groups.add(even.sort().join('') + '|' + odd.sort().join(''));
    }
    return groups.size;
};
