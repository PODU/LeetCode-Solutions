/**
 * @param {number[]} encoding
 */
// keep an index into the encoding and the number already consumed
var RLEIterator = function(encoding) {
    this.enc = encoding;
    this.i = 0; // index of current run's count
    this.used = 0; // consumed from current run
};

/**
 * @param {number} n
 * @return {number}
 */
RLEIterator.prototype.next = function(n) {
    while (this.i < this.enc.length) {
        const remaining = this.enc[this.i] - this.used;
        if (n <= remaining) {
            this.used += n;
            return this.enc[this.i + 1];
        }
        n -= remaining;
        this.i += 2;
        this.used = 0;
    }
    return -1;
};
