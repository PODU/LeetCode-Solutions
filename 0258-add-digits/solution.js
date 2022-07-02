/**
 * @param {number} num
 * @return {number}
 */
// digital root computed in closed form
var addDigits = function(num) {
    return num === 0 ? 0 : 1 + (num - 1) % 9;
};
