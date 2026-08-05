/**
 * @param {number} money
 * @param {number} children
 * @return {number}
 */
var distMoney = function(money, children) {
    money -= children;
    if (money < 0) return -1;
    let eights = Math.min(Math.floor(money / 7), children);
    money -= eights * 7;
    if (eights === children && money > 0) eights--; // leftover with no valid recipient
    else if (children - eights === 1 && money === 3) eights--; // last child forced to $4
    return eights;
};
