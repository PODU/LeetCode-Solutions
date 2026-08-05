/**
 * @param {number[]} nums1
 * @param {number[]} nums2
 * @param {number} k
 * @return {number}
 */
// score = (sum of chosen nums1) * (min of chosen nums2). Sort index pairs by nums2
var maxScore = function(nums1, nums2, k) {
    class MHeap {
        constructor() { this.a = []; }
        get size() { return this.a.length; }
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
    const n = nums1.length;
    const idx = Array.from({ length: n }, (_, i) => i).sort((a, b) => nums2[b] - nums2[a]);
    const heap = new MHeap();
    let sum = 0, best = 0;
    for (const i of idx) {
        heap.push(nums1[i]);
        sum += nums1[i];
        if (heap.size > k) sum -= heap.pop();
        if (heap.size === k) best = Math.max(best, sum * nums2[i]);
    }
    return best;
};
