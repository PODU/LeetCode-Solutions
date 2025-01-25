/**
 * @param {number} n
 * @param {number} p
 * @param {number[]} banned
 * @param {number} k
 * @return {number[]}
 */
var minReverseOperations = function(n, p, banned, k) {
    const dist = new Array(n).fill(-1);
    dist[p] = 0;
    const bannedSet = new Set(banned);

    // per-parity sorted positions (excluding banned and start p), with DSU next pointers
    const pos = [[], []];
    const indexOf = new Map(); // position -> index within its parity array
    for (let i = 0; i < n; i++) {
        if (i === p || bannedSet.has(i)) continue;
        const par = i & 1;
        indexOf.set(i, pos[par].length);
        pos[par].push(i);
    }
    const nxt = [new Int32Array(pos[0].length + 1), new Int32Array(pos[1].length + 1)];
    for (let par = 0; par < 2; par++) for (let i = 0; i <= pos[par].length; i++) nxt[par][i] = i;
    const find = (par, i) => { while (nxt[par][i] !== i) { nxt[par][i] = nxt[par][nxt[par][i]]; i = nxt[par][i]; } return i; };

    let queue = [p];
    let d = 0;
    while (queue.length) {
        d++;
        const next = [];
        for (const x of queue) {
            const Lmin = Math.max(0, x - k + 1);
            const Lmax = Math.min(x, n - k);
            const ymin = 2 * Lmin + k - 1 - x;
            const ymax = 2 * Lmax + k - 1 - x;
            const par = ymin & 1;
            const arr = pos[par];
            // first array index whose position >= ymin
            let lo = 0, hi = arr.length;
            while (lo < hi) { const m = (lo + hi) >> 1; if (arr[m] < ymin) lo = m + 1; else hi = m; }
            let j = find(par, lo);
            while (j < arr.length && arr[j] <= ymax) {
                const v = arr[j];
                dist[v] = d;
                next.push(v);
                nxt[par][j] = j + 1; // remove
                j = find(par, j + 1);
            }
        }
        queue = next;
    }
    return dist;
};
