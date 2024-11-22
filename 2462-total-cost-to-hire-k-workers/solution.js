/**
 * @param {number[]} costs
 * @param {number} k
 * @param {number} candidates
 * @return {number}
 */
// maintain two min-heaps, one seeded from the front `candidates` workers and one from the
var totalCost = function(costs, k, candidates) {
    class HKHeap {
        constructor() { this.a = []; }
        size() { return this.a.length; }
        peek() { return this.a[0]; }
        push(v) {
            const a = this.a; a.push(v);
            let i = a.length - 1;
            while (i > 0) { const p = (i - 1) >> 1; if (a[p] <= a[i]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; }
        }
        pop() {
            const a = this.a, top = a[0], last = a.pop();
            if (a.length) {
                a[0] = last; let i = 0; const m = a.length;
                while (true) {
                    let l = 2 * i + 1, r = 2 * i + 2, s = i;
                    if (l < m && a[l] < a[s]) s = l;
                    if (r < m && a[r] < a[s]) s = r;
                    if (s === i) break;
                    [a[s], a[i]] = [a[i], a[s]]; i = s;
                }
            }
            return top;
        }
    }
    const n = costs.length;
    let i = 0, j = n - 1;
    const L = new HKHeap(), R = new HKHeap();
    for (let c = 0; c < candidates && i <= j; c++) L.push(costs[i++]);
    for (let c = 0; c < candidates && i <= j; c++) R.push(costs[j--]);
    let total = 0;
    for (let h = 0; h < k; h++) {
        const lv = L.size() ? L.peek() : Infinity;
        const rv = R.size() ? R.peek() : Infinity;
        if (lv <= rv) { total += L.pop(); if (i <= j) L.push(costs[i++]); }
        else { total += R.pop(); if (i <= j) R.push(costs[j--]); }
    }
    return total;
};
