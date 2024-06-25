/**
 * @param {number[]} startPos
 * @param {number[]} homePos
 * @param {number[]} rowCosts
 * @param {number[]} colCosts
 * @return {number}
 */
var minCost = function(startPos, homePos, rowCosts, colCosts) {
    const [sr, sc] = startPos, [hr, hc] = homePos;
    let cost = 0;
    if (sr < hr) for (let r = sr + 1; r <= hr; r++) cost += rowCosts[r];
    else for (let r = sr - 1; r >= hr; r--) cost += rowCosts[r];
    if (sc < hc) for (let c = sc + 1; c <= hc; c++) cost += colCosts[c];
    else for (let c = sc - 1; c >= hc; c--) cost += colCosts[c];
    return cost;
};
