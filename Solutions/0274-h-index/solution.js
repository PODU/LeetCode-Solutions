/**
 * @param {number[]} citations
 * @return {number}
 */
var hIndex = function(citations) {
    const n = citations.length;
    const buckets = new Array(n + 1).fill(0);

    for (let i = 0; i < n; i++) {
        buckets[Math.min(citations[i], n)]++;
    }

    let count = 0;
    for (let h = n; h >= 0; h--) {
        count += buckets[h];
        if (count >= h) return h;
    }
    return 0;
};
