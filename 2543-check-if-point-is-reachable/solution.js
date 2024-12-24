/**
 * @param {number} targetX
 * @param {number} targetY
 * @return {boolean}
 */
var isReachable = function(targetX, targetY) {
    const gcd = (a, b) => { while (b) { [a, b] = [b, a % b]; } return a; };
    let g = gcd(targetX, targetY);
    return (g & (g - 1)) === 0;
};
