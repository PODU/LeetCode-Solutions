var ProductOfNumbers = function() {
    this.prefix = [1];
};

/**
 * @param {number} num
 * @return {void}
 */
ProductOfNumbers.prototype.add = function(num) {
    if (num === 0) {
        this.prefix = [1];
    } else {
        this.prefix.push(this.prefix[this.prefix.length - 1] * num);
    }
};

/**
 * @param {number} k
 * @return {number}
 */
ProductOfNumbers.prototype.getProduct = function(k) {
    const len = this.prefix.length;
    if (k >= len) return 0; // window crosses a zero
    return this.prefix[len - 1] / this.prefix[len - 1 - k];
};
