/**
 * @param {number[][]} times
 * @param {number} targetFriend
 * @return {number}
 */
// process friends in arrival order (arrivals are distinct). Keep a
var smallestChair = function(times, targetFriend) {
    // index friends so we can identify the target after sorting by arrival
    const order = times.map((t, i) => [t[0], t[1], i]);
    order.sort((a, b) => a[0] - b[0]);

    const freeChairs = new BinHeap((a, b) => a - b); // chair numbers
    const occupied = new BinHeap((a, b) => a[0] - b[0]); // [leaveTime, chair]
    let nextChair = 0;

    for (const [arrival, leaving, idx] of order) {
        while (occupied.size() && occupied.peek()[0] <= arrival) {
            freeChairs.push(occupied.pop()[1]);
        }
        let chair;
        if (freeChairs.size()) chair = freeChairs.pop();
        else chair = nextChair++;
        if (idx === targetFriend) return chair;
        occupied.push([leaving, chair]);
    }
    return -1;
};

class BinHeap {
    constructor(cmp) {
        this.a = [];
        this.cmp = cmp;
    }
    size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(v) {
        const a = this.a, cmp = this.cmp;
        a.push(v);
        let i = a.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (cmp(a[i], a[p]) < 0) { [a[i], a[p]] = [a[p], a[i]]; i = p; }
            else break;
        }
    }
    pop() {
        const a = this.a, cmp = this.cmp;
        const top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last;
            let i = 0;
            for (;;) {
                const l = 2 * i + 1, r = 2 * i + 2;
                let s = i;
                if (l < a.length && cmp(a[l], a[s]) < 0) s = l;
                if (r < a.length && cmp(a[r], a[s]) < 0) s = r;
                if (s === i) break;
                [a[i], a[s]] = [a[s], a[i]]; i = s;
            }
        }
        return top;
    }
}
