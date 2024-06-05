// keep a timestamp->price map plus the latest timestamp for current()
function heapPush(h, val, cmp) {
    h.push(val);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (cmp(h[i], h[p]) < 0) { const t = h[i]; h[i] = h[p]; h[p] = t; i = p; }
        else break;
    }
}
function heapTop(h, cmp) {
    // sift down index 0 after external pop handled by caller
    return h[0];
}
function heapPop(h, cmp) {
    const top = h[0], last = h.pop();
    if (h.length) {
        h[0] = last;
        let i = 0; const n = h.length;
        for (;;) {
            let l = 2 * i + 1, r = l + 1, b = i;
            if (l < n && cmp(h[l], h[b]) < 0) b = l;
            if (r < n && cmp(h[r], h[b]) < 0) b = r;
            if (b === i) break;
            const t = h[i]; h[i] = h[b]; h[b] = t; i = b;
        }
    }
    return top;
}

var StockPrice = function() {
    this.ts = new Map();
    this.latest = 0;
    this.maxH = []; // top = highest price
    this.minH = []; // top = lowest price
    this.maxCmp = (a, b) => b[0] - a[0];
    this.minCmp = (a, b) => a[0] - b[0];
};

/**
 * @param {number} timestamp
 * @param {number} price
 * @return {void}
 */
StockPrice.prototype.update = function(timestamp, price) {
    this.ts.set(timestamp, price);
    if (timestamp >= this.latest) this.latest = timestamp;
    heapPush(this.maxH, [price, timestamp], this.maxCmp);
    heapPush(this.minH, [price, timestamp], this.minCmp);
};

/**
 * @return {number}
 */
StockPrice.prototype.current = function() {
    return this.ts.get(this.latest);
};

/**
 * @return {number}
 */
StockPrice.prototype.maximum = function() {
    while (this.ts.get(this.maxH[0][1]) !== this.maxH[0][0]) heapPop(this.maxH, this.maxCmp);
    return this.maxH[0][0];
};

/**
 * @return {number}
 */
StockPrice.prototype.minimum = function() {
    while (this.ts.get(this.minH[0][1]) !== this.minH[0][0]) heapPop(this.minH, this.minCmp);
    return this.minH[0][0];
};
