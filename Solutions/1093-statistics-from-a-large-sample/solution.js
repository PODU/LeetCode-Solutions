/**
 * @param {number[]} count
 * @return {number[]}
 */
var sampleStats = function(count) {
    let min = -1, max = -1, mode = 0;
    let total = 0;
    let sum = 0;
    for (let v = 0; v < 256; v++) {
        if (count[v] > 0) {
            if (min === -1) min = v;
            max = v;
            total += count[v];
            sum += v * count[v];
            if (count[v] > count[mode]) mode = v;
        }
    }
    const mean = sum / total;

    const nth = (k) => { // 1-based k-th smallest
        let cum = 0;
        for (let v = 0; v < 256; v++) {
            cum += count[v];
            if (cum >= k) return v;
        }
        return -1;
    };
    const median = total % 2 === 1
        ? nth((total + 1) / 2)
        : (nth(total / 2) + nth(total / 2 + 1)) / 2;

    return [min, max, mean, median, mode];
};
