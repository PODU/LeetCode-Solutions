/**
 * @param {number} target
 * @param {number} startFuel
 * @param {number[][]} stations
 * @return {number}
 */
var minRefuelStops = function(target, startFuel, stations) {
    // closure-based max-heap of fuel amounts
    const heap = [];
    const push = (v) => {
        heap.push(v);
        let i = heap.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (heap[p] >= heap[i]) break;
            const t = heap[p]; heap[p] = heap[i]; heap[i] = t;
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
                const l = 2 * i + 1, r = l + 1;
                let m = i;
                if (l < heap.length && heap[l] > heap[m]) m = l;
                if (r < heap.length && heap[r] > heap[m]) m = r;
                if (m === i) break;
                const t = heap[m]; heap[m] = heap[i]; heap[i] = t;
                i = m;
            }
        }
        return top;
    };

    let fuel = startFuel;
    let stops = 0;
    let i = 0;
    while (fuel < target) {
        while (i < stations.length && stations[i][0] <= fuel) {
            push(stations[i][1]);
            i++;
        }
        if (heap.length === 0) return -1; // stranded
        fuel += pop();
        stops++;
    }
    return stops;
};
