/**
 * @param {string} s
 * @param {number[]} distance
 * @return {boolean}
 */
// record the first index of each letter; on its second occurrence, the number of
var checkDistances = function(s, distance) {
    const first = new Array(26).fill(-1);
    for (let i = 0; i < s.length; i++) {
        const c = s.charCodeAt(i) - 97;
        if (first[c] === -1) first[c] = i;
        else if (i - first[c] - 1 !== distance[c]) return false;
    }
    return true;
};
