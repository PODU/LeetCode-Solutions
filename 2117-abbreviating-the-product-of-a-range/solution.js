/**
 * @param {number} left
 * @param {number} right
 * @return {string}
 */
// trailing zeros C = min(total factors of 2, total factors of 5) in the
var abbreviateProduct = function(left, right) {
    let c2 = 0, c5 = 0;
    for (let i = left; i <= right; i++) {
        let x = i;
        while (x % 2 === 0) { x /= 2; c2++; }
        while (x % 5 === 0) { x /= 5; c5++; }
    }
    const C = Math.min(c2, c5);

    const SUFMOD = 10000000000n; // 1e10
    let full = 1n, suf = 1n, big = false;
    let rem2 = C, rem5 = C;
    for (let i = left; i <= right; i++) {
        let x = BigInt(i);
        while (rem2 > 0 && x % 2n === 0n) { x /= 2n; rem2--; }
        while (rem5 > 0 && x % 5n === 0n) { x /= 5n; rem5--; }
        suf = (suf * x) % SUFMOD;
        if (!big) { full *= x; if (full >= SUFMOD) big = true; }
    }

    if (!big) return full.toString() + 'e' + C;

    // top ~17 digits (dropping low-order digits never disturbs the leading ones, and
    const CAP = 100000000000000000n; // 1e17
    let lead = 1n;
    for (let i = left; i <= right; i++) {
        lead *= BigInt(i);
        while (lead >= CAP) lead /= 10n;
    }
    const pre = lead.toString().slice(0, 5);
    const last5 = ('00000' + (suf % 100000n).toString()).slice(-5);
    return pre + '...' + last5 + 'e' + C;
};
