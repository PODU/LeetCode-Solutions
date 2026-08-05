/**
 * @param {number[]} candiesCount
 * @param {number[][]} queries
 * @return {boolean[]}
 */
var canEat = function(candiesCount, queries) {
    const n = candiesCount.length;
    const prefix = new Array(n + 1);
    prefix[0] = 0n;
    for (let i = 0; i < n; i++) prefix[i + 1] = prefix[i] + BigInt(candiesCount[i]);

    return queries.map(([type, day, cap]) => {
        const d1 = BigInt(day) + 1n;
        const reach = d1 * BigInt(cap) > prefix[type];
        const avail = d1 <= prefix[type + 1];
        return reach && avail;
    });
};
