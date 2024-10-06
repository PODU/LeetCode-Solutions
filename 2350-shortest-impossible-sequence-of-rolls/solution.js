/**
 * @param {number[]} rolls
 * @param {number} k
 * @return {number}
 */
// every length-L sequence is achievable as a subsequence iff we can find L
var shortestSequence = function(rolls, k) {
    let sets = 0;
    let seen = new Set();
    for (const r of rolls) {
        seen.add(r);
        if (seen.size === k) { sets++; seen = new Set(); }
    }
    return sets + 1;
};
