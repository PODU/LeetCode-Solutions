/**
 * @param {string} current
 * @param {string} correct
 * @return {number}
 */
// compute the minute gap between the two times (correct is never earlier)
var convertTime = function(current, correct) {
    const mins = (t) => parseInt(t.slice(0, 2), 10) * 60 + parseInt(t.slice(3), 10);
    let diff = mins(correct) - mins(current);
    let ops = 0;
    for (const step of [60, 15, 5, 1]) { ops += Math.floor(diff / step); diff %= step; }
    return ops;
};
