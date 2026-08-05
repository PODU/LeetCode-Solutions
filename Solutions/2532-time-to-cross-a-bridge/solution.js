/**
 * @param {number} n
 * @param {number} k
 * @param {number[][]} time
 * @return {number}
 */
// event-driven simulation with four priority queues: workers waiting on the left/right of
var findCrossingTime = function(n, k, time) {
    class BHeap {
        constructor(cmp) { this.a = []; this.cmp = cmp; }
        get size() { return this.a.length; }
        peek() { return this.a[0]; }
        push(v) {
            const a = this.a, cmp = this.cmp; a.push(v);
            let i = a.length - 1;
            while (i > 0) { const p = (i - 1) >> 1; if (!cmp(a[i], a[p])) break; [a[p], a[i]] = [a[i], a[p]]; i = p; }
        }
        pop() {
            const a = this.a, cmp = this.cmp, top = a[0], last = a.pop();
            if (a.length) {
                a[0] = last; let i = 0; const m = a.length;
                while (true) {
                    let l = 2 * i + 1, r = 2 * i + 2, best = i;
                    if (l < m && cmp(a[l], a[best])) best = l;
                    if (r < m && cmp(a[r], a[best])) best = r;
                    if (best === i) break;
                    [a[best], a[i]] = [a[i], a[best]]; i = best;
                }
            }
            return top;
        }
    }
    const eff = (i) => time[i][0] + time[i][2];
    const lessEff = (x, y) => eff(x) > eff(y) || (eff(x) === eff(y) && x > y);
    const waitLeft = new BHeap(lessEff);
    const waitRight = new BHeap(lessEff);
    const earlier = (x, y) => x[0] < y[0];
    const workLeft = new BHeap(earlier); // putting
    const workRight = new BHeap(earlier); // picking

    for (let i = 0; i < k; i++) waitLeft.push(i);

    let cur = 0, toPick = n, delivered = 0, ans = 0;
    while (delivered < n) {
        while (workRight.size && workRight.peek()[0] <= cur) waitRight.push(workRight.pop()[1]);
        while (workLeft.size && workLeft.peek()[0] <= cur) waitLeft.push(workLeft.pop()[1]);

        if (waitRight.size) {
            const w = waitRight.pop();
            cur += time[w][2]; // cross left
            delivered++;
            ans = cur;
            workLeft.push([cur + time[w][3], w]); // put box
        } else if (toPick > 0 && waitLeft.size) {
            const w = waitLeft.pop();
            cur += time[w][0]; // cross right
            toPick--;
            workRight.push([cur + time[w][1], w]); // pick box
        } else {
            let nx = Infinity;
            if (workRight.size) nx = Math.min(nx, workRight.peek()[0]);
            if (workLeft.size) nx = Math.min(nx, workLeft.peek()[0]);
            cur = nx;
        }
    }
    return ans;
};
