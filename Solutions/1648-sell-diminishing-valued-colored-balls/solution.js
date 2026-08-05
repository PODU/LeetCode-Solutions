/**
 * @param {number[]} inventory
 * @param {number} orders
 * @return {number}
 */
var maxProfit = function(inventory, orders) {
    const MOD = 1000000007n;
    const inv = [...inventory].sort((a, b) => b - a);
    inv.push(0);
    let total = 0n, ord = BigInt(orders), i = 0;
    // sum of integers from lo..hi inclusive
    const rangeSum = (lo, hi) => (lo + hi) * (hi - lo + 1n) / 2n;
    while (ord > 0n && i < inv.length - 1) {
        const cur = BigInt(inv[i]), next = BigInt(inv[i + 1]);
        const width = BigInt(i + 1);
        const drop = cur - next;
        const count = drop * width; // balls sellable to level the tier
        if (ord >= count) {
            total = (total + width * rangeSum(next + 1n, cur)) % MOD;
            ord -= count;
        } else {
            const fullRows = ord / width;
            const rem = ord % width;
            total = (total + width * rangeSum(cur - fullRows + 1n, cur)) % MOD;
            total = (total + rem * (cur - fullRows)) % MOD;
            ord = 0n;
        }
        i++;
    }
    return Number(total);
};
