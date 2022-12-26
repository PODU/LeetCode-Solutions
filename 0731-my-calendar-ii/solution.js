var MyCalendarTwo = function() {
    this.bookings = [];
    this.overlaps = [];
};

/**
 * @param {number} start
 * @param {number} end
 * @return {boolean}
 */
MyCalendarTwo.prototype.book = function(start, end) {
    for (const [os, oe] of this.overlaps) {
        if (start < oe && os < end) return false;
    }
    for (const [bs, be] of this.bookings) {
        const s = Math.max(start, bs);
        const e = Math.min(end, be);
        if (s < e) this.overlaps.push([s, e]);
    }
    this.bookings.push([start, end]);
    return true;
};

