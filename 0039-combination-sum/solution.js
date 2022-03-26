/**
 * @param {number[]} candidates
 * @param {number} target
 * @return {number[][]}
 */
var combinationSum = function(candidates, target) {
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
            if (c > remaining) break; // sorted: all later candidates also too large
            path.push(c);
            backtrack(i, remaining - c); // reuse allowed: stay at i
            path.pop();
        }
    };

    backtrack(0, target);
    return result;
};
