/**
 * @param {number[]} score
 * @return {string[]}
 */
var findRelativeRanks = function(score) {
    const n = score.length;
    const indices = Array.from({ length: n }, (_, i) => i);
    indices.sort((a, b) => score[b] - score[a]);

    const medals = ['Gold Medal', 'Silver Medal', 'Bronze Medal'];
    const result = new Array(n);
    for (let rank = 0; rank < n; rank++) {
        const idx = indices[rank];
        result[idx] = rank < 3 ? medals[rank] : String(rank + 1);
    }
    return result;
};
