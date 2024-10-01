/**
 * @param {number[]} amount
 * @return {number}
 */
// each second fills at most 2 cups (of different types). The answer is at least
var fillCups = function(amount) {
    const total = amount[0] + amount[1] + amount[2];
    const mx = Math.max(amount[0], amount[1], amount[2]);
    return Math.max(mx, Math.ceil(total / 2));
};
