/**
 * @param {number} n
 * @return {boolean}
 */
var reorderedPowerOf2 = function(n) {
    const signature = (x) => {
        const counts = new Array(10).fill(0);
        while (x > 0) {
            counts[x % 10]++;
            x = Math.floor(x / 10);
        }
        return counts.join(',');
    };

    const target = signature(n);
    for (let p = 1; p <= 1e9; p *= 2) {
        if (signature(p) === target) return true;
    }
    return false;
};
