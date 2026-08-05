/**
 * @param {string} text
 * @return {number}
 */
var distinctEchoSubstrings = function(text) {
    const n = text.length;
    const B1 = 131, B2 = 1000003;
    const h1 = new Uint32Array(n + 1), h2 = new Uint32Array(n + 1);
    const p1 = new Uint32Array(n + 1), p2 = new Uint32Array(n + 1);
    p1[0] = p2[0] = 1;
    for (let i = 0; i < n; i++) {
        const c = text.charCodeAt(i);
        h1[i + 1] = (Math.imul(h1[i], B1) + c) >>> 0;
        h2[i + 1] = (Math.imul(h2[i], B2) + c) >>> 0;
        p1[i + 1] = Math.imul(p1[i], B1) >>> 0;
        p2[i + 1] = Math.imul(p2[i], B2) >>> 0;
    }
    const sub1 = (i, j) => (h1[j] - Math.imul(h1[i], p1[j - i])) >>> 0;
    const sub2 = (i, j) => (h2[j] - Math.imul(h2[i], p2[j - i])) >>> 0;

    const seen = new Set();
    for (let half = 1; half * 2 <= n; half++) {
        for (let i = 0; i + 2 * half <= n; i++) {
            const mid = i + half, end = i + 2 * half;
            if (sub1(i, mid) === sub1(mid, end) &&
                sub2(i, mid) === sub2(mid, end)) {
                seen.add(sub1(i, end) * 4294967296 + sub2(i, end));
            }
        }
    }
    return seen.size;
};
