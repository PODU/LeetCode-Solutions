var UndergroundSystem = function() {
    this.open = new Map();
    this.stats = new Map();
};

/**
 * @param {number} id
 * @param {string} stationName
 * @param {number} t
 * @return {void}
 */
UndergroundSystem.prototype.checkIn = function(id, stationName, t) {
    this.open.set(id, [stationName, t]);
};

/**
 * @param {number} id
 * @param {string} stationName
 * @param {number} t
 * @return {void}
 */
UndergroundSystem.prototype.checkOut = function(id, stationName, t) {
    const [from, start] = this.open.get(id);
    this.open.delete(id);
    const key = from + ',' + stationName;
    const entry = this.stats.get(key) || [0, 0];
    entry[0] += t - start;
    entry[1]++;
    this.stats.set(key, entry);
};

/**
 * @param {string} startStation
 * @param {string} endStation
 * @return {number}
 */
UndergroundSystem.prototype.getAverageTime = function(startStation, endStation) {
    const [total, count] = this.stats.get(startStation + ',' + endStation);
    return total / count;
};
