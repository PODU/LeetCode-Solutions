/**
 * @param {number} num
 * @return {number}
 */
// the sign is preserved. For a negative number, the smallest value has the
var smallestNumber = function(num) {
    const neg = num < 0;
    const ds = ('' + Math.abs(num)).split('').map(Number);
    if (neg) {
        ds.sort((a, b) => b - a);
        return -Number(ds.join(''));
    }
    ds.sort((a, b) => a - b);
    if (ds[0] === 0) {
        let i = 0;
        while (i < ds.length && ds[i] === 0) i++;
        if (i < ds.length) { const t = ds[0]; ds[0] = ds[i]; ds[i] = t; }
    }
    return Number(ds.join(''));
};
