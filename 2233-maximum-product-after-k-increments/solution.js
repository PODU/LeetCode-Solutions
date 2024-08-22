/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// to maximize a product under a fixed number of +1 increments, always
// own binary heap — avoid the judge's preloaded global MinHeap name
class BinHeap {
    constructor() { this.a = []; }
    size() { return this.a.length; }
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
var maximumProduct = function(nums, k) {
    const MOD = 1000000007n;
    const h = new BinHeap();
    for (const x of nums) h.push(x);
    for (let i = 0; i < k; i++) {
        const mn = h.pop();
        h.push(mn + 1);
    }
    let prod = 1n;
    for (const x of h.a) prod = (prod * BigInt(x)) % MOD;
    return Number(prod);
};
