/**
 * @param {string} num
 * @param {number} k
 * @return {string}
 */
// greedy per output slot: pick the smallest digit whose earliest
var minInteger = function(num, k) {
    const n = num.length;
    const queues = Array.from({ length: 10 }, () => []);
    const heads = new Int32Array(10);
    for (let i = 0; i < n; i++) queues[num.charCodeAt(i) - 48].push(i);
    const bit = new Int32Array(n + 1); // removed-count Fenwick (1-based)
    const add = i => { for (i++; i <= n; i += i & -i) bit[i]++; };
    const query = i => { let s = 0; for (i++; i > 0; i -= i & -i) s += bit[i]; return s; }; // removed at index <= i
    const out = new Array(n);
    for (let slot = 0; slot < n; slot++) {
        for (let d = 0; d <= 9; d++) {
            if (heads[d] >= queues[d].length) continue;
            const p = queues[d][heads[d]];
            const cost = p - query(p - 1);
            if (cost <= k) {
                k -= cost;
                out[slot] = d;
                heads[d]++;
                add(p);
                break;
            }
        }
    }
    return out.join('');
};
