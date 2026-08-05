/**
 * @param {number} total
 * @param {number} cost1
 * @param {number} cost2
 * @return {number}
 */
// for each possible pen count p (0 .. floor(total/cost1)), the remaining
var waysToBuyPensPencils = function(total, cost1, cost2) {
    let ways = 0;
    for (let spent = 0; spent <= total; spent += cost1) {
        ways += Math.floor((total - spent) / cost2) + 1;
    }
    return ways;
};
