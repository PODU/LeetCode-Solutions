/**
 * @param {number[]} rods
 * @return {number}
 */
var tallestBillboard = function(rods) {
    let dp = new Map([[0, 0]]);

    for (const rod of rods) {
        const ndp = new Map(dp);
        for (const [diff, shorter] of dp) {
            const taller = shorter + diff;

            const d1 = diff + rod;
            if (!ndp.has(d1) || ndp.get(d1) < shorter) ndp.set(d1, shorter);

            const newShort = Math.min(taller, shorter + rod);
            const d2 = Math.abs(taller - (shorter + rod));
            if (!ndp.has(d2) || ndp.get(d2) < newShort) ndp.set(d2, newShort);
        }
        dp = ndp;
    }
    return dp.get(0) || 0;
};
