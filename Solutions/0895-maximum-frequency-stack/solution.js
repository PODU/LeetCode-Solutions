var FreqStack = function() {
    this.freq = new Map();
    this.group = [[]]; // group[f] for f >= 1; index 0 unused
    this.maxFreq = 0;
};

/**
 * @param {number} val
 * @return {void}
 */
FreqStack.prototype.push = function(val) {
    const f = (this.freq.get(val) || 0) + 1;
    this.freq.set(val, f);
    if (f > this.maxFreq) {
        this.maxFreq = f;
        this.group.push([]);
    }
    this.group[f].push(val);
};

/**
 * @return {number}
 */
FreqStack.prototype.pop = function() {
    const stack = this.group[this.maxFreq];
    const val = stack.pop();
    this.freq.set(val, this.maxFreq - 1);
    if (stack.length === 0) {
        this.group.pop();
        this.maxFreq--;
    }
    return val;
};
