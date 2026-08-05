/**
 * @param {number} length
 */
var SnapshotArray = function(length) {
    this.history = Array.from({ length }, () => [[-1, 0]]);
    this.snapId = 0;
};

/**
 * @param {number} index
 * @param {number} val
 * @return {void}
 */
SnapshotArray.prototype.set = function(index, val) {
    const h = this.history[index];
    const last = h[h.length - 1];
    if (last[0] === this.snapId) {
        last[1] = val;
    } else {
        h.push([this.snapId, val]);
    }
};

/**
 * @return {number}
 */
SnapshotArray.prototype.snap = function() {
    return this.snapId++;
};

/**
 * @param {number} index
 * @param {number} snap_id
 * @return {number}
 */
SnapshotArray.prototype.get = function(index, snap_id) {
    const h = this.history[index];
    let lo = 0, hi = h.length - 1;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (h[mid][0] <= snap_id) lo = mid; else hi = mid - 1;
    }
    return h[lo][1];
};
