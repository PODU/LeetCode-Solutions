/**
 * @param {string} colors
 * @param {number[]} neededTime
 * @return {number}
 */
var minCost = function(colors, neededTime) {
    let total = 0, runMax = 0;
    for (let i = 0; i < colors.length; i++) {
        if (i > 0 && colors[i] !== colors[i - 1]) runMax = 0;
        total += Math.min(runMax, neededTime[i]);
        runMax = Math.max(runMax, neededTime[i]);
    }
    return total;
};
