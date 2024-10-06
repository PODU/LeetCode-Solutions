class BinHeap {
    constructor() { this.a = []; }
    size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a; a.push(x);
        let i = a.length - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (a[i] < a[p]) { [a[i], a[p]] = [a[p], a[i]]; i = p; } else break; }
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last; let i = 0; const n = a.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, s = i;
                if (l < n && a[l] < a[s]) s = l;
                if (r < n && a[r] < a[s]) s = r;
                if (s !== i) { [a[i], a[s]] = [a[s], a[i]]; i = s; } else break;
            }
        }
        return top;
    }
}
var NumberContainers = function() {
    this.idx = new Map(); // index -> number
    this.heaps = new Map(); // number -> BinHeap of indices
};
/**
 * @param {number} index
 * @param {number} number
 * @return {void}
 */
NumberContainers.prototype.change = function(index, number) {
    this.idx.set(index, number);
    if (!this.heaps.has(number)) this.heaps.set(number, new BinHeap());
    this.heaps.get(number).push(index);
};
/**
 * @param {number} number
 * @return {number}
 */
NumberContainers.prototype.find = function(number) {
    const h = this.heaps.get(number);
    if (!h) return -1;
    while (h.size()) {
        const top = h.peek();
        if (this.idx.get(top) === number) return top;
        h.pop();
    }
    return -1;
};
