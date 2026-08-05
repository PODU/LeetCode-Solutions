/**
 * @param {number[][]} rects
 */
var Solution = function(rects) {
    this.rects = rects;
    this.prefix = new Array(rects.length);
    let total = 0;
    for (let i = 0; i < rects.length; i++) {
        const [x1, y1, x2, y2] = rects[i];
        total += (x2 - x1 + 1) * (y2 - y1 + 1);
        this.prefix[i] = total;
    }
    this.total = total;
};

/**
 * @return {number[]}
 */
Solution.prototype.pick = function() {
    const k = Math.floor(Math.random() * this.total);
    // binary search for the first prefix sum strictly greater than k
    let lo = 0, hi = this.prefix.length - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (this.prefix[mid] <= k) {
            lo = mid + 1;
        } else {
            hi = mid;
        }
    }
    const [x1, y1, x2, y2] = this.rects[lo];
    const width = x2 - x1 + 1;
    const height = y2 - y1 + 1;
    const base = lo === 0 ? 0 : this.prefix[lo - 1];
    const offset = k - base;
    const x = x1 + (offset % width);
    const y = y1 + Math.floor(offset / width);
    return [x, y];
};

