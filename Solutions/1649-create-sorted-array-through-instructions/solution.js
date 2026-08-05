/**
 * @param {number[]} instructions
 * @return {number}
 */
// A Fenwick tree over the value domain counts inserted elements. For
var createSortedArray = function(instructions) {
    const MOD = 1000000007;
    let maxVal = 0;
    for (const v of instructions) if (v > maxVal) maxVal = v;
    const bit = new Int32Array(maxVal + 2);
    const add = i => { for (; i <= maxVal + 1; i += i & -i) bit[i]++; };
    const query = i => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; };
    let total = 0;
    for (let i = 0; i < instructions.length; i++) {
        const v = instructions[i];
        const less = query(v - 1); // strictly less
        const lessOrEq = query(v);
        const greater = i - lessOrEq; // strictly greater
        total = (total + Math.min(less, greater)) % MOD;
        add(v);
    }
    return total;
};
