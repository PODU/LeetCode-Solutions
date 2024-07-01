function hpush(h, x, cmp) {
    h.push(x);
    let i = h.length - 1;
    while (i > 0) { const p = (i - 1) >> 1; if (cmp(h[i], h[p]) < 0) { const t = h[i]; h[i] = h[p]; h[p] = t; i = p; } else break; }
}
function hpop(h, cmp) {
    const top = h[0], last = h.pop();
    if (h.length) {
        h[0] = last;
        let i = 0; const n = h.length;
        for (;;) {
            let l = 2 * i + 1, r = l + 1, b = i;
            if (l < n && cmp(h[l], h[b]) < 0) b = l;
            if (r < n && cmp(h[r], h[b]) < 0) b = r;
            if (b === i) break;
            const t = h[i]; h[i] = h[b]; h[b] = t; i = b;
        }
    }
    return top;
}
function rc(a, b) { return a[1] !== b[1] ? b[1] - a[1] : (a[0] < b[0] ? -1 : 1); }
const worstTop = (x, y) => rc(y, x); // reversed: worst location bubbles to the top

var SORTracker = function() {
    this.rest = []; // best on top
    this.left = []; // worst on top, holds the top g
};

/**
 * @param {string} name
 * @param {number} score
 * @return {void}
 */
SORTracker.prototype.add = function(name, score) {
    hpush(this.rest, [name, score], rc);
    if (this.left.length && rc(this.rest[0], this.left[0]) < 0) {
        const a = hpop(this.rest, rc);
        const b = hpop(this.left, worstTop);
        hpush(this.left, a, worstTop);
        hpush(this.rest, b, rc);
    }
};

/**
 * @return {string}
 */
SORTracker.prototype.get = function() {
    const best = hpop(this.rest, rc);
    hpush(this.left, best, worstTop);
    return this.left[0][0];
};
