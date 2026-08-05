// maintain a set of disjoint intervals sorted by start, plus a running count
var CountIntervals = function() {
    this.iv = []; // disjoint, sorted by left
    this.total = 0;
};
/**
 * @param {number} left
 * @param {number} right
 * @return {void}
 */
CountIntervals.prototype.add = function(left, right) {
    const iv = this.iv;
    // first index whose interval's right >= left (a merge candidate)
    let lo = 0, hi = iv.length;
    while (lo < hi) { const mid = (lo + hi) >> 1; if (iv[mid][1] >= left) hi = mid; else lo = mid + 1; }
    const start = lo;
    let nl = left, nr = right, removed = 0, j = start;
    while (j < iv.length && iv[j][0] <= right) {
        nl = Math.min(nl, iv[j][0]);
        nr = Math.max(nr, iv[j][1]);
        removed += iv[j][1] - iv[j][0] + 1;
        j++;
    }
    iv.splice(start, j - start, [nl, nr]);
    this.total += (nr - nl + 1) - removed;
};
/**
 * @return {number}
 */
CountIntervals.prototype.count = function() {
    return this.total;
};
