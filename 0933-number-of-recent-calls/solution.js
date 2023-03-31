// queue of timestamps with a head pointer; drop entries older than
var RecentCounter = function() {
    this.queue = [];
    this.head = 0;
};

/**
 * @param {number} t
 * @return {number}
 */
RecentCounter.prototype.ping = function(t) {
    this.queue.push(t);
    while (this.queue[this.head] < t - 3000) this.head++;
    return this.queue.length - this.head;
};
