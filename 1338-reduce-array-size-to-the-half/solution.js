/**
 * @param {number[]} arr
 * @return {number}
 */
var minSetSize = function(arr) {
    const counts = new Map();
    for (const v of arr) counts.set(v, (counts.get(v) || 0) + 1);

    const freqs = [...counts.values()].sort((a, b) => b - a);
    const target = arr.length / 2;
    let removed = 0;
    let picked = 0;
    for (const f of freqs) {
        removed += f;
        picked++;
        if (removed >= target) break;
    }
    return picked;
};
