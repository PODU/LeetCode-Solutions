/**
 * @param {number[]} barcodes
 * @return {number[]}
 */
var rearrangeBarcodes = function(barcodes) {
    const counts = new Map();
    for (const b of barcodes) counts.set(b, (counts.get(b) || 0) + 1);

    const groups = [...counts.entries()].sort((a, b) => b[1] - a[1]);

    const n = barcodes.length;
    const out = new Array(n);
    let pos = 0;
    for (const [value, count] of groups) {
        for (let k = 0; k < count; k++) {
            out[pos] = value;
            pos += 2;
            if (pos >= n) pos = 1; // switch to odd slots
        }
    }
    return out;
};
