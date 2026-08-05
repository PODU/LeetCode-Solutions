/**
 * @param {number[]} nums
 * @return {number}
 */
var sumOfFlooredPairs = function(nums) {
    const MOD = 1000000007;
    let maxVal = 0;
    for (const x of nums) if (x > maxVal) maxVal = x;
    const freq = new Int32Array(maxVal + 1);
    for (const x of nums) freq[x]++;
    const prefix = new Int32Array(maxVal + 1);
    prefix[0] = freq[0];
    for (let v = 1; v <= maxVal; v++) prefix[v] = prefix[v - 1] + freq[v];

    let total = 0;
    for (let d = 1; d <= maxVal; d++) {
        if (freq[d] === 0) continue;
        for (let k = 1; k * d <= maxVal; k++) {
            const lo = k * d;
            const hi = Math.min((k + 1) * d - 1, maxVal);
            const cnt = prefix[hi] - prefix[lo - 1];
            if (cnt > 0) total = (total + freq[d] * ((k * cnt) % MOD)) % MOD;
        }
    }
    return total;
};
