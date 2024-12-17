/**
 * @param {number} value
 * @param {number} k
 */
// track only the length of the current trailing run of values equal to `value`. Each
var DataStream = function(value, k) {
    this.value = value;
    this.k = k;
    this.run = 0;
};

/**
 * @param {number} num
 * @return {boolean}
 */
DataStream.prototype.consec = function(num) {
    this.run = num === this.value ? this.run + 1 : 0;
    return this.run >= this.k;
};
