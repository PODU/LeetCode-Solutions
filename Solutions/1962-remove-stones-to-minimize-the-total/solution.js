/**
 * @param {number[]} piles
 * @param {number} k
 * @return {number}
 */
var minStoneSum = function(piles, k) {
    const h = piles.slice();
    const n = h.length;
    const down = (i) => {
        for (;;) {
            const l = 2 * i + 1, r = l + 1;
            let b = i;
            if (l < n && h[l] > h[b]) b = l;
            if (r < n && h[r] > h[b]) b = r;
            if (b === i) break;
            const t = h[i]; h[i] = h[b]; h[b] = t;
            i = b;
        }
    };
    for (let i = (n >> 1) - 1; i >= 0; i--) down(i);
    for (let t = 0; t < k; t++) {
        if (h[0] <= 1) break; // halving 1 or 0 removes nothing; nothing bigger exists
        h[0] -= Math.floor(h[0] / 2);
        down(0);
    }
    let sum = 0;
    for (let i = 0; i < n; i++) sum += h[i];
    return sum;
};
