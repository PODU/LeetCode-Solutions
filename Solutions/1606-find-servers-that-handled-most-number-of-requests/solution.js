/**
 * @param {number} k
 * @param {number[]} arrival
 * @param {number[]} load
 * @return {number[]}
 */
var busiestServers = function(k, arrival, load) {
    // fenwick tree of available flags (1-indexed)
    const bit = new Int32Array(k + 1);
    const add = (i, delta) => { for (i++; i <= k; i += i & -i) bit[i] += delta; };
    const prefix = i => { let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; };
    // smallest 0-based index whose prefix count == rank (1-based rank)
    const findKth = rank => {
        let pos = 0, r = rank;
        let logK = 1; while ((1 << logK) <= k) logK++;
        for (let pw = 1 << logK; pw > 0; pw >>= 1) {
            if (pos + pw <= k && bit[pos + pw] < r) { pos += pw; r -= bit[pos]; }
        }
        return pos; // 0-based index of the rank-th available
    };
    for (let i = 0; i < k; i++) add(i, 1); // all available

    const firstFrom = start => {
        if (start >= k) start = 0;
        const before = prefix(start - 1); // available in [0, start-1]
        const total = prefix(k - 1);
        if (total - before > 0) return findKth(before + 1); // first available >= start
        if (before > 0) return findKth(1); // wrap to earliest available
        return -1;
    };

    // min-heap of [endTime, server]
    const hp = [];
    const hpush = item => {
        hp.push(item);
        let i = hp.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hp[p][0] <= hp[i][0]) break;
            [hp[p], hp[i]] = [hp[i], hp[p]]; i = p;
        }
    };
    const hpop = () => {
        const top = hp[0], last = hp.pop();
        if (hp.length) {
            hp[0] = last;
            let i = 0;
            while (2 * i + 1 < hp.length) {
                let c = 2 * i + 1;
                if (c + 1 < hp.length && hp[c + 1][0] < hp[c][0]) c++;
                if (hp[i][0] <= hp[c][0]) break;
                [hp[i], hp[c]] = [hp[c], hp[i]]; i = c;
            }
        }
        return top;
    };

    const counts = new Int32Array(k);
    for (let i = 0; i < arrival.length; i++) {
        const t = arrival[i];
        while (hp.length && hp[0][0] <= t) {
            const [, server] = hpop();
            add(server, 1);
        }
        const server = firstFrom(i % k);
        if (server !== -1) {
            add(server, -1);
            counts[server]++;
            hpush([t + load[i], server]);
        }
    }
    let max = 0;
    for (let i = 0; i < k; i++) if (counts[i] > max) max = counts[i];
    const res = [];
    for (let i = 0; i < k; i++) if (counts[i] === max) res.push(i);
    return res;
};
