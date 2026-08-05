/**
 * @param {number[]} nums
 * @return {number}
 */
var countDifferentSubsequenceGCDs = function(nums) {
    let maxVal = 0;
    for (const x of nums) if (x > maxVal) maxVal = x;
    const present = new Uint8Array(maxVal + 1);
    for (const x of nums) present[x] = 1;

    const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };

    let count = 0;
    for (let g = 1; g <= maxVal; g++) {
        let cur = 0;
        for (let m = g; m <= maxVal; m += g) {
            if (present[m]) {
                cur = cur === 0 ? m : gcd(cur, m);
                if (cur === g) break; // achieved exactly g
            }
        }
        if (cur === g) count++;
    }
    return count;
};
