/**
 * @param {number} batchSize
 * @param {number[]} groups
 * @return {number}
 */
var maxHappyGroups = function(batchSize, groups) {
    const cnt = new Array(batchSize).fill(0);
    let happy0 = 0;
    for (const g of groups) {
        const r = g % batchSize;
        if (r === 0) happy0++;
        else cnt[r]++;
    }
    const memo = new Map();
    const dp = (counts, cur) => {
        const key = counts.join(',') + '|' + cur;
        if (memo.has(key)) return memo.get(key);
        let best = 0;
        for (let r = 1; r < batchSize; r++) {
            if (counts[r] === 0) continue;
            counts[r]--;
            const gain = (cur === 0 ? 1 : 0) + dp(counts, (cur + r) % batchSize);
            counts[r]++;
            if (gain > best) best = gain;
        }
        memo.set(key, best);
        return best;
    };
    return happy0 + dp(cnt, 0);
};
