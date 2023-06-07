/**
 * @param {number[]} values
 * @param {number[]} labels
 * @param {number} numWanted
 * @param {number} useLimit
 * @return {number}
 */
var largestValsFromLabels = function(values, labels, numWanted, useLimit) {
    const order = values.map((v, i) => i).sort((a, b) => values[b] - values[a]);
    const used = new Map();
    let total = 0;
    let taken = 0;

    for (const i of order) {
        if (taken === numWanted) break;
        const label = labels[i];
        const u = used.get(label) || 0;
        if (u < useLimit) {
            used.set(label, u + 1);
            total += values[i];
            taken++;
        }
    }
    return total;
};
