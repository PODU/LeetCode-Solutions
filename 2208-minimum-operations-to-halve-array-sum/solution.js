/**
 * @param {number[]} nums
 * @return {number}
 */
class BinHeap {
    constructor(cmp) { this.a = []; this.cmp = cmp; }
    size() { return this.a.length; }
    push(x) {
        const a = this.a; a.push(x);
        let i = a.length - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (this.cmp(a[i], a[p]) < 0) { [a[i], a[p]] = [a[p], a[i]]; i = p; } else break; }
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last; let i = 0; const n = a.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, s = i;
                if (l < n && this.cmp(a[l], a[s]) < 0) s = l;
                if (r < n && this.cmp(a[r], a[s]) < 0) s = r;
                if (s !== i) { [a[i], a[s]] = [a[s], a[i]]; i = s; } else break;
            }
        }
        return top;
    }
}
var halveArray = function(nums) {
    let sum = 0;
    for (const x of nums) sum += x;
    const target = sum / 2;
    const h = new BinHeap((a, b) => b - a); // max-heap
    for (const x of nums) h.push(x);
    let reduced = 0, ops = 0;
    while (reduced < target) {
        const half = h.pop() / 2;
        reduced += half;
        h.push(half);
        ops++;
    }
    return ops;
};
