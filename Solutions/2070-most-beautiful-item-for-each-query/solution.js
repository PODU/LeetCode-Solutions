/**
 * @param {number[][]} items
 * @param {number[]} queries
 * @return {number[]}
 */
// sort items by price and build a prefix maximum of beauty, so
var maximumBeauty = function(items, queries) {
    items.sort((a, b) => a[0] - b[0]);
    const n = items.length;
    const prices = new Array(n), maxB = new Array(n);
    let mb = 0;
    for (let i = 0; i < n; i++) {
        prices[i] = items[i][0];
        if (items[i][1] > mb) mb = items[i][1];
        maxB[i] = mb;
    }
    return queries.map((q) => {
        let lo = 0, hi = n;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (prices[mid] <= q) lo = mid + 1; else hi = mid; }
        return lo > 0 ? maxB[lo - 1] : 0;
    });
};
