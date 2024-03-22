/**
 * @param {number} n
 */
var SeatManager = function(n) {
    this.next = 1;
    this.heap = [];
};

SeatManager.prototype._up = function(i) {
    const h = this.heap;
    while (i > 0) { const p = (i - 1) >> 1; if (h[p] <= h[i]) break; [h[p], h[i]] = [h[i], h[p]]; i = p; }
};
SeatManager.prototype._down = function() {
    const h = this.heap, m = h.length; let i = 0;
    while (true) { let s = i, l = 2 * i + 1, r = l + 1;
        if (l < m && h[l] < h[s]) s = l; if (r < m && h[r] < h[s]) s = r;
        if (s === i) break; [h[s], h[i]] = [h[i], h[s]]; i = s; }
};

/**
 * @return {number}
 */
SeatManager.prototype.reserve = function() {
    if (this.heap.length) { const t = this.heap[0], last = this.heap.pop(); if (this.heap.length) { this.heap[0] = last; this._down(); } return t; }
    return this.next++;
};

/**
 * @param {number} seatNumber
 * @return {void}
 */
SeatManager.prototype.unreserve = function(seatNumber) {
    this.heap.push(seatNumber);
    this._up(this.heap.length - 1);
};
