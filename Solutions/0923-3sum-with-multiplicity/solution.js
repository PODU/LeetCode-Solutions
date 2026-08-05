/**
 * @param {number[]} arr
 * @param {number} target
 * @return {number}
 */
var threeSumMulti = function(arr, target) {
    const MOD = 1000000007;
    const count = new Array(101).fill(0);
    for (const v of arr) count[v]++;

    let total = 0;
    for (let x = 0; x <= 100; x++) {
        if (count[x] === 0) continue;
        for (let y = x; y <= 100; y++) {
            if (count[y] === 0) continue;
            const z = target - x - y;
            if (z < y || z > 100 || count[z] === 0) continue;

            let ways;
            if (x === y && y === z) {
                ways = count[x] * (count[x] - 1) * (count[x] - 2) / 6;
            } else if (x === y) {
                ways = count[x] * (count[x] - 1) / 2 * count[z];
            } else if (y === z) {
                ways = count[x] * (count[y] * (count[y] - 1) / 2);
            } else {
                ways = count[x] * count[y] * count[z];
            }
            total = (total + ways) % MOD;
        }
    }
    return total;
};
