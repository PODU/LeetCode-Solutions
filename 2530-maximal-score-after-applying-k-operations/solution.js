/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number}
 */
// each operation should take the current largest value (greedy), add it to the score, and
var maxKelements = function(nums, k) {
    class MSHeap {
        constructor(arr) { this.a = arr; this.build(); }
        build() { for (let i = (this.a.length >> 1) - 1; i >= 0; i--) this.down(i); }
        down(i) {
            const a = this.a, n = a.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, big = i;
                if (l < n && a[l] > a[big]) big = l;
                if (r < n && a[r] > a[big]) big = r;
                if (big === i) break;
                [a[big], a[i]] = [a[i], a[big]]; i = big;
            }
        }
        pop() {
            const a = this.a, top = a[0], last = a.pop();
            if (a.length) { a[0] = last; this.down(0); }
            return top;
        }
        push(v) {
            const a = this.a; a.push(v);
            let i = a.length - 1;
            while (i > 0) { const p = (i - 1) >> 1; if (a[p] >= a[i]) break; [a[p], a[i]] = [a[i], a[p]]; i = p; }
        }
    }
    const heap = new MSHeap(nums.slice());
    let score = 0;
    for (let i = 0; i < k; i++) {
        const top = heap.pop();
        score += top;
        heap.push(Math.ceil(top / 3));
    }
    return score;
};
