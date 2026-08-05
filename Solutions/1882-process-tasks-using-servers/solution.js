/**
 * @param {number[]} servers
 * @param {number[]} tasks
 * @return {number[]}
 */
// keep two heaps — free servers ordered by (weight, index) and busy
var assignTasks = function(servers, tasks) {
    const n = servers.length, m = tasks.length;

    const makeHeap = (cmp) => {
        const h = [];
        const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (cmp(h[p], h[i]) <= 0) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };
        const down = () => { let i = 0; const s = h.length; while (true) { let b = i, l = 2 * i + 1, r = l + 1;
            if (l < s && cmp(h[l], h[b]) < 0) b = l; if (r < s && cmp(h[r], h[b]) < 0) b = r;
            if (b === i) break; [h[b], h[i]] = [h[i], h[b]]; i = b; } };
        return { h, push: (x) => { h.push(x); up(h.length - 1); }, pop: () => { const t = h[0], last = h.pop(); if (h.length) { h[0] = last; down(); } return t; }, size: () => h.length, top: () => h[0] };
    };

    // free: [weight, index]
    const free = makeHeap((a, b) => a[0] !== b[0] ? a[0] - b[0] : a[1] - b[1]);
    const busy = makeHeap((a, b) => a[0] - b[0]);
    for (let i = 0; i < n; i++) free.push([servers[i], i]);

    const ans = new Array(m);
    let time = 0;
    for (let j = 0; j < m; j++) {
        if (j > time) time = j;
        while (busy.size() && busy.top()[0] <= time) {
            const [, w, idx] = busy.pop();
            free.push([w, idx]);
        }
        if (free.size() === 0) {
            time = busy.top()[0];
            while (busy.size() && busy.top()[0] <= time) {
                const [, w, idx] = busy.pop();
                free.push([w, idx]);
            }
        }
        const [w, idx] = free.pop();
        ans[j] = idx;
        busy.push([time + tasks[j], w, idx]);
    }
    return ans;
};
