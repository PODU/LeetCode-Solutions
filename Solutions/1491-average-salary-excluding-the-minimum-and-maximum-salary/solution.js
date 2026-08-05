/**
 * @param {number[]} salary
 * @return {number}
 */
// one pass tracking sum, min, max
var average = function(salary) {
    let sum = 0, min = Infinity, max = -Infinity;
    for (const s of salary) {
        sum += s;
        if (s < min) min = s;
        if (s > max) max = s;
    }
    return (sum - min - max) / (salary.length - 2);
};
