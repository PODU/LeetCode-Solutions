/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
class BinHeap {
    constructor() { this.a = []; }
    size() { return this.a.length; }
    push(x) {
        const a = this.a; a.push(x); let i = a.length - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (a[i][0] < a[p][0]) { [a[i], a[p]] = [a[p], a[i]]; i = p; } else break; }
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last; let i = 0; const n = a.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, s = i;
                if (l < n && a[l][0] < a[s][0]) s = l;
                if (r < n && a[r][0] < a[s][0]) s = r;
                if (s !== i) { [a[i], a[s]] = [a[s], a[i]]; i = s; } else break;
            }
        }
        return top;
    }
}
var kSum = function(nums, k) {
    let maxSum = 0;
    for (const x of nums) if (x > 0) maxSum += x;
    const abs = nums.map(Math.abs).sort((a, b) => a - b);
    const n = abs.length;
    let cur = 0; // 1st smallest subset sum = 0
    const h = new BinHeap();
    h.push([abs[0], 0]);
    for (let j = 1; j < k; j++) {
        const [s, i] = h.pop();
        cur = s;
        if (i + 1 < n) {
            h.push([s + abs[i + 1], i + 1]); // include next element
            h.push([s - abs[i] + abs[i + 1], i + 1]); // swap out current for next
        }
    }
    return maxSum - cur;
};
