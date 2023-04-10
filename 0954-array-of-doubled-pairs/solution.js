/**
 * @param {number[]} arr
 * @return {boolean}
 */
var canReorderDoubled = function(arr) {
    const counts = new Map();
    for (const v of arr) counts.set(v, (counts.get(v) || 0) + 1);

    const keys = [...counts.keys()].sort((a, b) => Math.abs(a) - Math.abs(b));

    for (const x of keys) {
        const cx = counts.get(x);
        if (cx === 0) continue;
        if (x === 0) {
            if (cx % 2 !== 0) return false;
            counts.set(0, 0);
            continue;
        }
        const partner = 2 * x;
        const cp = counts.get(partner) || 0;
        if (cp < cx) return false;
        counts.set(x, 0);
        counts.set(partner, cp - cx);
    }
    return true;
};
