class MRHeap {
    constructor(cmp) { this.a = []; this.cmp = cmp; }
    size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a; a.push(x); let i = a.length - 1;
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
/**
 * @param {number} n
 * @param {number[][]} meetings
 * @return {number}
 */
var mostBooked = function(n, meetings) {
    meetings.sort((a, b) => a[0] - b[0]);
    const free = new MRHeap((x, y) => x - y); // room numbers
    for (let i = 0; i < n; i++) free.push(i);
    const busy = new MRHeap((x, y) => x[0] - y[0] || x[1] - y[1]); // [freeTime, room]
    const count = new Array(n).fill(0);

    for (const [start, end] of meetings) {
        const dur = end - start;
        while (busy.size() && busy.peek()[0] <= start) free.push(busy.pop()[1]);
        let room;
        if (free.size()) {
            room = free.pop();
            busy.push([end, room]);
        } else {
            const [freeAt, r] = busy.pop();
            room = r;
            busy.push([freeAt + dur, room]);
        }
        count[room]++;
    }
    let best = 0;
    for (let i = 1; i < n; i++) if (count[i] > count[best]) best = i;
    return best;
};
