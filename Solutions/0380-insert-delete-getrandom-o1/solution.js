var RandomizedSet = function() {
    this.values = [];
    this.index = new Map();
};

/**
 * @param {number} val
 * @return {boolean} true if val was not already present
 */
RandomizedSet.prototype.insert = function(val) {
    if (this.index.has(val)) return false;
    this.index.set(val, this.values.length);
    this.values.push(val);
    return true;
};

/**
 * @param {number} val
 * @return {boolean} true if val was present and removed
 */
RandomizedSet.prototype.remove = function(val) {
    if (!this.index.has(val)) return false;
    const idx = this.index.get(val);
    const last = this.values[this.values.length - 1];
    this.values[idx] = last;
    this.index.set(last, idx);
    this.values.pop();
    this.index.delete(val);
    return true;
};

/**
 * @return {number}
 */
RandomizedSet.prototype.getRandom = function() {
    return this.values[Math.floor(Math.random() * this.values.length)];
};
