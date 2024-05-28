var DetectSquares = function() {
    this.cnt = new Map(); // "x,y" -> count
    this.cols = new Map(); // x -> Map(y -> count)
};

/**
 * @param {number[]} point
 * @return {void}
 */
DetectSquares.prototype.add = function(point) {
    const [x, y] = point;
    const key = x + ',' + y;
    this.cnt.set(key, (this.cnt.get(key) || 0) + 1);
    if (!this.cols.has(x)) this.cols.set(x, new Map());
    const col = this.cols.get(x);
    col.set(y, (col.get(y) || 0) + 1);
};

/**
 * @param {number[]} point
 * @return {number}
 */
DetectSquares.prototype.count = function(point) {
    const [px, py] = point;
    const col = this.cols.get(px);
    if (!col) return 0;
    let ans = 0;
    for (const [y, c] of col) {
        if (y === py) continue;
        const d = Math.abs(y - py);
        for (const x2 of [px - d, px + d]) {
            ans += c * (this.cnt.get(x2 + ',' + py) || 0) * (this.cnt.get(x2 + ',' + y) || 0);
        }
    }
    return ans;
};
