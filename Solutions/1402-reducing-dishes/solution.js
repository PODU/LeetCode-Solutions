/**
 * @param {number[]} satisfaction
 * @return {number}
 */
// sort descending; keep adding dishes while the running suffix
var maxSatisfaction = function(satisfaction) {
    satisfaction.sort((a, b) => b - a);
    let total = 0;
    let suffix = 0;
    for (const s of satisfaction) {
        suffix += s;
        if (suffix <= 0) break;
        total += suffix;
    }
    return total;
};
