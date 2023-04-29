/**
 * @param {number} startValue
 * @param {number} target
 * @return {number}
 */
var brokenCalc = function(startValue, target) {
    let ops = 0;
    while (target > startValue) {
        target = target % 2 === 0 ? target / 2 : target + 1;
        ops++;
    }
    return ops + (startValue - target);
};
