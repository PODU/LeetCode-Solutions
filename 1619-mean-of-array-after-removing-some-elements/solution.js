/**
 * @param {number[]} arr
 * @return {number}
 */
var trimMean = function(arr) {
    const a = [...arr].sort((x, y) => x - y);
    const n = a.length, cut = n / 20;
    let sum = 0;
    for (let i = cut; i < n - cut; i++) sum += a[i];
    return sum / (n - 2 * cut);
};
