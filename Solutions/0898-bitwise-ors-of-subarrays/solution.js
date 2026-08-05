/**
 * @param {number[]} arr
 * @return {number}
 */
var subarrayBitwiseORs = function(arr) {
    const all = new Set();
    let cur = new Set();
    for (const v of arr) {
        const next = new Set([v]);
        for (const x of cur) next.add(x | v);
        for (const x of next) all.add(x);
        cur = next;
    }
    return all.size;
};
