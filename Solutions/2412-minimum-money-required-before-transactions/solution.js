/**
 * @param {number[][]} transactions
 * @return {number}
 */
// to survive the worst order, imagine every "losing" transaction (cost > cashback)
var minimumMoney = function(transactions) {
    let totalLoss = 0;
    for (const [cost, cashback] of transactions) totalLoss += Math.max(0, cost - cashback);
    let ans = 0;
    for (const [cost, cashback] of transactions) {
        const loss = Math.max(0, cost - cashback);
        ans = Math.max(ans, totalLoss - loss + cost);
    }
    return ans;
};
