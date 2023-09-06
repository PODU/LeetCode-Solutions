/**
 * @param {number[][]} events
 * @return {number}
 */
// greedy — iterate days; keep a min-heap of end days for events
var maxEvents = function(events) {
    events.sort((a, b) => a[0] - b[0]);

    const heap = [];
    const push = (v) => {
        heap.push(v);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] <= heap[i]) break;
            [heap[p], heap[i]] = [heap[i], heap[p]];
            i = p;
        }
    };
    const pop = () => {
        const top = heap[0];
        const last = heap.pop();
        if (heap.length > 0) {
            heap[0] = last;
            let i = 0;
            for (;;) {
                const l = 2 * i + 1, r = 2 * i + 2;
                let s = i;
                if (l < heap.length && heap[l] < heap[s]) s = l;
                if (r < heap.length && heap[r] < heap[s]) s = r;
                if (s === i) break;
                [heap[s], heap[i]] = [heap[i], heap[s]];
                i = s;
            }
        }
        return top;
    };

    let attended = 0;
    let idx = 0;
    const maxDay = Math.max(...events.map(e => e[1]));

    for (let day = 1; day <= maxDay; day++) {
        while (idx < events.length && events[idx][0] === day) {
            push(events[idx][1]);
            idx++;
        }
        while (heap.length > 0 && heap[0] < day) pop();
        if (heap.length > 0) {
            pop();
            attended++;
        }
    }
    return attended;
};
