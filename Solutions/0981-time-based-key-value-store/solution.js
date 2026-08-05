// per key keep parallel arrays of timestamps and values (already
var TimeMap = function() {
    this.store = new Map(); // key -> { times: number[], values: string[] }
};

/**
 * @param {string} key
 * @param {string} value
 * @param {number} timestamp
 * @return {void}
 */
TimeMap.prototype.set = function(key, value, timestamp) {
    if (!this.store.has(key)) {
        this.store.set(key, { times: [], values: [] });
    }
    const entry = this.store.get(key);
    entry.times.push(timestamp);
    entry.values.push(value);
};

/**
 * @param {string} key
 * @param {number} timestamp
 * @return {string}
 */
TimeMap.prototype.get = function(key, timestamp) {
    const entry = this.store.get(key);
    if (!entry || entry.times.length === 0 || entry.times[0] > timestamp) return '';

    let lo = 0, hi = entry.times.length - 1;
    while (lo < hi) {
        const mid = (lo + hi + 1) >> 1;
        if (entry.times[mid] <= timestamp) lo = mid; else hi = mid - 1;
    }
    return entry.values[lo];
};
