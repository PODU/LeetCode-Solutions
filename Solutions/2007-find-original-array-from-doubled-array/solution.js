/**
 * @param {number[]} changed
 * @return {number[]}
 */
var findOriginalArray = function(changed) {
    if (changed.length % 2 === 1) return [];
    changed.sort((a, b) => a - b);
    const cnt = new Map();
    for (const x of changed) cnt.set(x, (cnt.get(x) || 0) + 1);
    const res = [];
    for (const x of changed) {
        if ((cnt.get(x) || 0) === 0) continue;
        cnt.set(x, cnt.get(x) - 1);
        const d = x * 2;
        if ((cnt.get(d) || 0) === 0) return [];
        cnt.set(d, cnt.get(d) - 1);
        res.push(x);
    }
    return res;
};
