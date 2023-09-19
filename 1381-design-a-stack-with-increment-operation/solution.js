/**
 * @param {number} maxSize
 */
var CustomStack = function(maxSize) {
    this.maxSize = maxSize;
    this.stack = [];
    this.inc = [];
};

/**
 * @param {number} x
 * @return {void}
 */
CustomStack.prototype.push = function(x) {
    if (this.stack.length < this.maxSize) {
        this.stack.push(x);
        this.inc.push(0);
    }
};

/**
 * @return {number}
 */
CustomStack.prototype.pop = function() {
    if (this.stack.length === 0) return -1;
    const i = this.stack.length - 1;
    const add = this.inc.pop();
    if (i > 0) this.inc[i - 1] += add;
    return this.stack.pop() + add;
};

/**
 * @param {number} k
 * @param {number} val
 * @return {void}
 */
CustomStack.prototype.increment = function(k, val) {
    const i = Math.min(k, this.stack.length) - 1;
    if (i >= 0) this.inc[i] += val;
};
