/**
 * @param {number[]} dist
 * @param {number} hour
 * @return {number}
 */
var minSpeedOnTime = function(dist, hour) {
    const n = dist.length;
    const hourH = Math.round(hour * 100);
    // if the n-1 mandatory integer hours already exceed the deadline it's impossible
    if (BigInt(n - 1) * 100n >= BigInt(hourH)) return -1;

    const last = BigInt(dist[n - 1]);
    const feasible = (sp) => {
        const spB = BigInt(sp);
        let sumCeil = 0n;
        for (let i = 0; i < n - 1; i++) {
            sumCeil += BigInt(Math.ceil(dist[i] / sp));
        }
        return (sumCeil * spB + last) * 100n <= BigInt(hourH) * spB;
    };

    let lo = 1, hi = 10000000;
    while (lo < hi) {
        const mid = (lo + hi) >> 1;
        if (feasible(mid)) hi = mid; else lo = mid + 1;
    }
    return lo;
};
