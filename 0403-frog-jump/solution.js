/**
 * @param {number[]} stones
 * @return {boolean}
 */
// map each stone position to the Set of jump sizes that can land on
var canCross = function(stones) {
    const n = stones.length;
    const reach = new Map();
    for (const pos of stones) reach.set(pos, new Set());
    reach.get(stones[0]).add(0);

    for (const pos of stones) {
        const jumps = reach.get(pos);
        for (const k of jumps) {
            for (let step = k - 1; step <= k + 1; step++) {
                if (step <= 0) continue;
                const next = pos + step;
                if (next === pos) continue;
                const target = reach.get(next);
                if (target) target.add(step);
            }
        }
    }

    return reach.get(stones[n - 1]).size > 0;
};
