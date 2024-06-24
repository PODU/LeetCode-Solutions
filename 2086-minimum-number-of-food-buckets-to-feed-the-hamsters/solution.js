/**
 * @param {string} hamsters
 * @return {number}
 */
// greedy left to right. For each hamster: if a bucket was already placed to
var minimumBuckets = function(hamsters) {
    const h = hamsters.split('');
    const n = h.length;
    let buckets = 0;
    for (let i = 0; i < n; i++) {
        if (h[i] !== 'H') continue;
        if (i - 1 >= 0 && h[i - 1] === 'B') continue;            // already fed from the left
        if (i + 1 < n && h[i + 1] === '.') { h[i + 1] = 'B'; buckets++; continue; }
        if (i - 1 >= 0 && h[i - 1] === '.') { h[i - 1] = 'B'; buckets++; continue; }
        return -1;
    }
    return buckets;
};
