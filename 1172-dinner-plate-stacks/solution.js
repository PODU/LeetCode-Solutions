/**
 * @param {number} capacity
 */
// array of stacks + min-heap of indices that MIGHT have free space
var DinnerPlates = function(capacity) {
    this.capacity = capacity;
    this.stacks = [];
    this.freeHeap = []; // min-heap of candidate indices with space
};

DinnerPlates.prototype._heapPush = function(v) {
    const h = this.freeHeap;
    h.push(v);
    let i = h.length - 1;
    while (i > 0) {
        const p = (i - 1) >> 1;
        if (h[p] <= h[i]) break;
        [h[p], h[i]] = [h[i], h[p]];
        i = p;
    }
};

DinnerPlates.prototype._heapPop = function() {
    const h = this.freeHeap;
    const top = h[0];
    const last = h.pop();
    if (h.length > 0) {
        h[0] = last;
        let i = 0;
        for (;;) {
            const l = 2 * i + 1, r = 2 * i + 2;
            let m = i;
            if (l < h.length && h[l] < h[m]) m = l;
            if (r < h.length && h[r] < h[m]) m = r;
            if (m === i) break;
            [h[m], h[i]] = [h[i], h[m]];
            i = m;
        }
    }
    return top;
};

/**
 * @param {number} val
 * @return {void}
 */
DinnerPlates.prototype.push = function(val) {
    // discard stale heap entries (full or beyond the current row)
    while (this.freeHeap.length > 0) {
        const i = this.freeHeap[0];
        if (i < this.stacks.length && this.stacks[i].length < this.capacity) {
            this.stacks[i].push(val);
            if (this.stacks[i].length === this.capacity) this._heapPop();
            return;
        }
        this._heapPop();
    }
    this.stacks.push([val]);
    if (this.capacity > 1) this._heapPush(this.stacks.length - 1);
};

/**
 * @return {number}
 */
DinnerPlates.prototype.pop = function() {
    while (this.stacks.length > 0 && this.stacks[this.stacks.length - 1].length === 0) {
        this.stacks.pop();
    }
    if (this.stacks.length === 0) return -1;
    const idx = this.stacks.length - 1;
    const top = this.stacks[idx];
    const val = top.pop();
    if (top.length === 0) this.stacks.pop();
    else this._heapPush(idx); // surviving stack now has free space
    return val;
};

/**
 * @param {number} index
 * @return {number}
 */
DinnerPlates.prototype.popAtStack = function(index) {
    if (index >= this.stacks.length || this.stacks[index].length === 0) return -1;
    const val = this.stacks[index].pop();
    this._heapPush(index); // now has space
    return val;
};
