/**
 * @param {number[][]} orders
 * @return {number}
 */
// simulate with two heaps — a max-heap of buy orders (by price) and a
var getNumberOfBacklogOrders = function(orders) {
    const MOD = 1000000007;
    // heap stored as array of [price, amount]; cmp(a,b) < 0 means a has priority
    const makeHeap = (cmp) => {
        const h = [];
        const up = (i) => { while (i > 0) { const p = (i - 1) >> 1; if (cmp(h[p], h[i]) <= 0) break; [h[p], h[i]] = [h[i], h[p]]; i = p; } };
        const down = () => { let i = 0; const m = h.length; while (true) { let s = i, l = 2 * i + 1, r = l + 1;
            if (l < m && cmp(h[l], h[s]) < 0) s = l; if (r < m && cmp(h[r], h[s]) < 0) s = r;
            if (s === i) break; [h[s], h[i]] = [h[i], h[s]]; i = s; } };
        return {
            h,
            push: (x) => { h.push(x); up(h.length - 1); },
            pop: () => { const t = h[0], last = h.pop(); if (h.length) { h[0] = last; down(); } return t; },
            top: () => h[0],
            size: () => h.length,
        };
    };
    const buy = makeHeap((a, b) => b[0] - a[0]); // max price first
    const sell = makeHeap((a, b) => a[0] - b[0]); // min price first

    for (let [price, amount, type] of orders) {
        if (type === 0) { // buy
            while (amount > 0 && sell.size() && sell.top()[0] <= price) {
                const s = sell.top();
                const m = Math.min(amount, s[1]);
                amount -= m; s[1] -= m;
                if (s[1] === 0) sell.pop();
            }
            if (amount > 0) buy.push([price, amount]);
        } else { // sell
            while (amount > 0 && buy.size() && buy.top()[0] >= price) {
                const b = buy.top();
                const m = Math.min(amount, b[1]);
                amount -= m; b[1] -= m;
                if (b[1] === 0) buy.pop();
            }
            if (amount > 0) sell.push([price, amount]);
        }
    }

    let total = 0;
    for (const [, a] of buy.h) total = (total + a) % MOD;
    for (const [, a] of sell.h) total = (total + a) % MOD;
    return total;
};
