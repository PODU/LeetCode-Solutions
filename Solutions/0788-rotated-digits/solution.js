/**
 * @param {number} n
 * @return {number}
 */
var rotatedDigits = function(n) {
    const invalid = new Set([3, 4, 7]);
    const changing = new Set([2, 5, 6, 9]);
    let good = 0;

    for (let x = 1; x <= n; x++) {
        let valid = true;
        let changed = false;
        for (let t = x; t > 0; t = Math.floor(t / 10)) {
            const d = t % 10;
            if (invalid.has(d)) { valid = false; break; }
            if (changing.has(d)) changed = true;
        }
        if (valid && changed) good++;
    }

    return good;
};
