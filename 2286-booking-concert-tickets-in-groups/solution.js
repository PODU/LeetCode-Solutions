var BookMyShow = function(n, m) {
    this.n = n;
    this.m = m;
    this.rem = new Array(n).fill(m); // empty seats per row
    this.maxT = new Array(4 * n).fill(0);
    this.sumT = new Array(4 * n).fill(0);
    this.ptr = 0; // smallest row not yet completely full (for scatter)
    this._build(1, 0, n - 1);
};
BookMyShow.prototype._build = function(node, l, r) {
    if (l === r) { this.maxT[node] = this.m; this.sumT[node] = this.m; return; }
    const mid = (l + r) >> 1;
    this._build(2 * node, l, mid);
    this._build(2 * node + 1, mid + 1, r);
    this.maxT[node] = Math.max(this.maxT[2 * node], this.maxT[2 * node + 1]);
    this.sumT[node] = this.sumT[2 * node] + this.sumT[2 * node + 1];
};
BookMyShow.prototype._update = function(node, l, r, idx, val) {
    if (l === r) { this.maxT[node] = val; this.sumT[node] = val; return; }
    const mid = (l + r) >> 1;
    if (idx <= mid) this._update(2 * node, l, mid, idx, val);
    else this._update(2 * node + 1, mid + 1, r, idx, val);
    this.maxT[node] = Math.max(this.maxT[2 * node], this.maxT[2 * node + 1]);
    this.sumT[node] = this.sumT[2 * node] + this.sumT[2 * node + 1];
};
// leftmost row in [0,hi] whose remaining >= k, or -1
BookMyShow.prototype._firstGE = function(node, l, r, hi, k) {
    if (l > hi || this.maxT[node] < k) return -1;
    if (l === r) return l;
    const mid = (l + r) >> 1;
    const left = this._firstGE(2 * node, l, mid, hi, k);
    if (left !== -1) return left;
    return this._firstGE(2 * node + 1, mid + 1, r, hi, k);
};
// sum of remaining in [0,hi]
BookMyShow.prototype._sum = function(node, l, r, hi) {
    if (l > hi) return 0;
    if (r <= hi) return this.sumT[node];
    const mid = (l + r) >> 1;
    return this._sum(2 * node, l, mid, hi) + this._sum(2 * node + 1, mid + 1, r, hi);
};
/**
 * @param {number} k
 * @param {number} maxRow
 * @return {number[]}
 */
BookMyShow.prototype.gather = function(k, maxRow) {
    const r = this._firstGE(1, 0, this.n - 1, maxRow, k);
    if (r === -1) return [];
    const c = this.m - this.rem[r];
    this.rem[r] -= k;
    this._update(1, 0, this.n - 1, r, this.rem[r]);
    return [r, c];
};
/**
 * @param {number} k
 * @param {number} maxRow
 * @return {boolean}
 */
BookMyShow.prototype.scatter = function(k, maxRow) {
    if (this._sum(1, 0, this.n - 1, maxRow) < k) return false;
    let need = k;
    while (need > 0 && this.ptr <= maxRow) {
        if (this.rem[this.ptr] === 0) { this.ptr++; continue; }
        const take = Math.min(this.rem[this.ptr], need);
        this.rem[this.ptr] -= take;
        need -= take;
        this._update(1, 0, this.n - 1, this.ptr, this.rem[this.ptr]);
        if (this.rem[this.ptr] === 0) this.ptr++;
    }
    return true;
};
