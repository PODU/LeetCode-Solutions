/**
 * @param {number[]} costs
 * @param {number} coins
 * @return {number}
 */
// to buy the most bars, always buy the cheapest first. Counting-sort
var maxIceCream = function(costs, coins) {
    let maxCost = 0;
    for (const c of costs) if (c > maxCost) maxCost = c;
    const freq = new Int32Array(maxCost + 1);
    for (const c of costs) freq[c]++;

    let bought = 0;
    for (let price = 1; price <= maxCost && coins >= price; price++) {
        if (freq[price] === 0) continue;
        const canBuy = Math.min(freq[price], Math.floor(coins / price));
        bought += canBuy;
        coins -= canBuy * price;
    }
    return bought;
};
