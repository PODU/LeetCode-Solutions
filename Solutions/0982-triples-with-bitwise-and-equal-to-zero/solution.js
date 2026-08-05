/**
 * @param {number[]} nums
 * @return {number}
 */
var countTriplets = function(nums) {
    const LIMIT = 1 << 16;
    const pairCount = new Uint32Array(LIMIT);
    for (const a of nums) {
        for (const b of nums) {
            pairCount[a & b]++;
        }
    }

    let total = 0;
    const FULL = LIMIT - 1;
    for (const num of nums) {
        const comp = ~num & FULL;
        let sub = comp;
        for (;;) {
            total += pairCount[sub];
            if (sub === 0) break;
            sub = (sub - 1) & comp;
        }
    }
    return total;
};
