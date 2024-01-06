/**
 * @param {number} n
 */
var OrderedStream = function(n) {
    this.data = new Array(n + 2).fill(null);
    this.ptr = 1;
};

/**
 * @param {number} idKey
 * @param {string} value
 * @return {string[]}
 */
OrderedStream.prototype.insert = function(idKey, value) {
    this.data[idKey] = value;
    const res = [];
    while (this.data[this.ptr] !== null && this.data[this.ptr] !== undefined) {
        res.push(this.data[this.ptr]);
        this.ptr++;
    }
    return res;
};
