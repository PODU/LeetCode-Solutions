/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum2 = function(candidates, target) {
    candidates.sort((a, b) => a - b);
    const result = [];
    const path = [];

    const backtrack = (start, remaining) => {
        if (remaining === 0) {
            result.push(path.slice());
            return;
        }
        for (let i = start; i < candidates.length; i++) {
            const c = candidates[i];
            if (c > remaining) break; // sorted: no smaller remainder possible ahead
            if (i > start && candidates[i] === candidates[i - 1]) continue; // skip dup at same depth
            path.push(c);
            backtrack(i + 1, remaining - c); // each candidate used at most once
            path.pop();
        }
    };

    backtrack(0, target);
    return result;
};
