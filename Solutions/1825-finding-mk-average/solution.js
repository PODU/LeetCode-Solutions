/**
 * @param {number} m
 * @param {number} k
 */
// keep a sliding window of the last m stream values in a queue, backed
var MKAverage = function(m, k) {
    this.m = m;
    this.k = k;
    this.MAX = 100000;
    this.LOG = 17;
    this.cnt = new Float64Array(this.MAX + 1);
    this.sum = new Float64Array(this.MAX + 1);
    this.queue = [];
    this.total = 0; // total sum of values currently in window
};

MKAverage.prototype._update = function(pos, dc) {
    this.total += dc * pos;
    for (let i = pos; i <= this.MAX; i += i & -i) { this.cnt[i] += dc; this.sum[i] += dc * pos; }
};

MKAverage.prototype._smallestSum = function(need) {
    let pos = 0, s = 0, rem = need;
    for (let j = this.LOG; j >= 0; j--) {
        const nxt = pos + (1 << j);
        if (nxt <= this.MAX && this.cnt[nxt] <= rem) {
            pos = nxt; rem -= this.cnt[nxt]; s += this.sum[nxt];
        }
    }
    return s + rem * (pos + 1); // the remaining `rem` sit at value pos+1
};

/**
 * @param {number} num
 * @return {void}
 */
MKAverage.prototype.addElement = function(num) {
    this.queue.push(num);
    this._update(num, 1);
    if (this.queue.length > this.m) {
        const old = this.queue.shift();
        this._update(old, -1);
    }
};

/**
 * @return {number}
 */
MKAverage.prototype.calculateMKAverage = function() {
    if (this.queue.length < this.m) return -1;
    const smallK = this._smallestSum(this.k);
    const largeK = this.total - this._smallestSum(this.m - this.k);
    const mid = this.total - smallK - largeK;
    return Math.floor(mid / (this.m - 2 * this.k));
};
