var MyCalendarThree = function() {
    this.delta = new Map();
};

/**
 * @param {number} start
 * @param {number} end
 * @return {number}
 */
MyCalendarThree.prototype.book = function(start, end) {
    this.delta.set(start, (this.delta.get(start) || 0) + 1);
    this.delta.set(end, (this.delta.get(end) || 0) - 1);

    const keys = [...this.delta.keys()].sort((a, b) => a - b);
    let running = 0;
    let max = 0;
    for (const k of keys) {
        running += this.delta.get(k);
        if (running > max) max = running;
    }
    return max;
};

