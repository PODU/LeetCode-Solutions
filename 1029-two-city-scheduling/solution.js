/**
 * @param {number[][]} costs
 * @return {number}
 */
var twoCitySchedCost = function(costs) {
    costs.sort((p, q) => (p[0] - p[1]) - (q[0] - q[1]));
    const n = costs.length / 2;
    let total = 0;
    for (let i = 0; i < costs.length; i++) {
        total += i < n ? costs[i][0] : costs[i][1];
    }
    return total;
};
