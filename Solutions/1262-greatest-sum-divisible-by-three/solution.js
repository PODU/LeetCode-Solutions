/**
 * @param {number[]} nums
 * @return {number}
 */
var maxSumDivThree = function(nums) {
    let total = 0;
    const small = { 1: [Infinity, Infinity], 2: [Infinity, Infinity] };

    for (const v of nums) {
        total += v;
        const r = v % 3;
        if (r !== 0) {
            const s = small[r];
            if (v < s[0]) { s[1] = s[0]; s[0] = v; }
            else if (v < s[1]) s[1] = v;
        }
    }

    const rem = total % 3;
    if (rem === 0) return total;
    const other = 3 - rem;
    const dropSame = small[rem][0];
    const dropOther = small[other][0] + small[other][1];
    return total - Math.min(dropSame, dropOther);
};
