/**
 * @param {number} m
 * @param {number} n
 */
var Solution = function(m, n) {
    this.n = n;
    this.total = m * n;
    this.remaining = this.total;
    this.map = new Map();
};

/**
 * @return {number[]}
 */
Solution.prototype.flip = function() {
    const x = Math.floor(Math.random() * this.remaining);
    const realX = this.map.has(x) ? this.map.get(x) : x;

    const last = this.remaining - 1;
    this.map.set(x, this.map.has(last) ? this.map.get(last) : last);
    this.remaining--;

    return [Math.floor(realX / this.n), realX % this.n];
};

/**
 * @return {void}
 */
Solution.prototype.reset = function() {
    this.map.clear();
    this.remaining = this.total;
};

