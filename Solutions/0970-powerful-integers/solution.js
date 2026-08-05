/**
 * @param {number} x
 * @param {number} y
 * @param {number} bound
 * @return {number[]}
 */
var powerfulIntegers = function(x, y, bound) {
    const powers = (base) => {
        const out = [1];
        if (base > 1) {
            let p = base;
            while (p < bound) {
                out.push(p);
                p *= base;
            }
        }
        return out;
    };

    const result = new Set();
    for (const px of powers(x)) {
        for (const py of powers(y)) {
            if (px + py <= bound) result.add(px + py);
        }
    }
    return [...result];
};
