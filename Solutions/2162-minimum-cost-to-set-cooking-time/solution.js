/**
 * @param {number} startAt
 * @param {number} moveCost
 * @param {number} pushCost
 * @param {number} targetSeconds
 * @return {number}
 */
var minCostSetTime = function(startAt, moveCost, pushCost, targetSeconds) {
    const cost = (m, s) => {
        if (m < 0 || m > 99 || s < 0 || s > 99) return Infinity;
        const digits = ('' + (m * 100 + s)).split('').map(Number);
        let cur = startAt, c = 0;
        for (const d of digits) {
            if (d !== cur) { c += moveCost; cur = d; }
            c += pushCost;
        }
        return c;
    };
    const m = Math.floor(targetSeconds / 60), s = targetSeconds % 60;
    return Math.min(cost(m, s), cost(m - 1, s + 60));
};
