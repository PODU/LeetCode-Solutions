/**
 * @param {number[]} milestones
 * @return {number}
 */
var numberOfWeeks = function(milestones) {
    let sum = 0, max = 0;
    for (const x of milestones) { sum += x; if (x > max) max = x; }
    const rest = sum - max;
    if (max > rest + 1) return 2 * rest + 1;
    return sum;
};
