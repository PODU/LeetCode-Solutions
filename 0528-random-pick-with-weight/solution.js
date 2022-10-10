/**
 * @param {number[]} w
 */
var Solution = function(w) {
    this.prefix = new Array(w.length);
    let sum = 0;
    for (let i = 0; i < w.length; i++) {
        sum += w[i];
        this.prefix[i] = sum;
    }
    this.total = sum;
};

/**
 * @return {number}
 */
Solution.prototype.pickIndex = function() {
    const target = Math.floor(Math.random() * this.total) + 1;
    let lo = 0;
    let hi = this.prefix.length - 1;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (this.prefix[mid] >= target) {
            hi = mid;
        } else {
            lo = mid + 1;
        }
    }
    return lo;
};

