/**
 * @param {number} target
 * @return {number}
 */
// by symmetry the answer for target and -target is the same, so take the absolute value
var reachNumber = function(target) {
    target = Math.abs(target);
    let k = 0;
    let sum = 0;
    while (sum < target || (sum - target) % 2 !== 0) {
        k++;
        sum += k;
    }
    return k;
};
