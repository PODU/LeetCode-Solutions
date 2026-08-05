var RandomizedCollection = function() {
    this.values = [];
    this.indices = new Map();
};

/**
 * @param {number} val
 * @return {boolean} true if the collection did not already contain val
 */
RandomizedCollection.prototype.insert = function(val) {
    const wasAbsent = !this.indices.has(val);
    if (wasAbsent) this.indices.set(val, new Set());
    this.indices.get(val).add(this.values.length);
    this.values.push(val);
    return wasAbsent;
};

/**
 * @param {number} val
 * @return {boolean} true if val was present and one occurrence was removed
 */
RandomizedCollection.prototype.remove = function(val) {
    const set = this.indices.get(val);
    if (!set || set.size === 0) return false;

    const idx = set.values().next().value;
    set.delete(idx);

    const lastIdx = this.values.length - 1;
    if (idx !== lastIdx) {
        const lastVal = this.values[lastIdx];
        this.values[idx] = lastVal;
        const lastSet = this.indices.get(lastVal);
        lastSet.delete(lastIdx);
        lastSet.add(idx);
    }

    this.values.pop();
    if (set.size === 0) this.indices.delete(val);
    return true;
};

/**
 * @return {number}
 */
RandomizedCollection.prototype.getRandom = function() {
    return this.values[Math.floor(Math.random() * this.values.length)];
};
