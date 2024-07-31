/**
 * @param {number} finalSum
 * @return {number[]}
 */
var maximumEvenSplit = function(finalSum) {
    if (finalSum % 2 !== 0) return [];
    const res = [];
    let cur = 2, rem = finalSum;
    while (cur <= rem) { res.push(cur); rem -= cur; cur += 2; }
    if (rem > 0) res[res.length - 1] += rem;
    return res;
};
