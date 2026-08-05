/**
 * @param {number[]} arr
 * @return {number[]}
 */
var arrayRankTransform = function(arr) {
    const rank = new Map();
    [...new Set(arr)].sort((a, b) => a - b)
        .forEach((v, i) => rank.set(v, i + 1));
    return arr.map(v => rank.get(v));
};
