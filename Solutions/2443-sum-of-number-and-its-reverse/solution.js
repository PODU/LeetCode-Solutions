/**
 * @param {number} num
 * @return {boolean}
 */
// the candidate addend can only be in [0, num], so try each i and check whether i plus
var sumOfNumberAndReverse = function(num) {
    const rev = (x) => Number(String(x).split('').reverse().join(''));
    for (let i = 0; i <= num; i++) if (i + rev(i) === num) return true;
    return false;
};
