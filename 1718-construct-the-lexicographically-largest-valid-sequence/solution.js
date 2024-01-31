/**
 * @param {number} n
 * @return {number[]}
 */
var constructDistancedSequence = function(n) {
    const size = 2 * n - 1;
    const res = new Array(size).fill(0);
    const used = new Array(n + 1).fill(false);

    const backtrack = (i) => {
        if (i === size) return true;
        if (res[i] !== 0) return backtrack(i + 1);
        for (let v = n; v >= 1; v--) {
            if (used[v]) continue;
            if (v === 1) {
                used[1] = true;
                res[i] = 1;
                if (backtrack(i + 1)) return true;
                res[i] = 0;
                used[1] = false;
            } else {
                const j = i + v;
                if (j < size && res[j] === 0) {
                    used[v] = true;
                    res[i] = v;
                    res[j] = v;
                    if (backtrack(i + 1)) return true;
                    res[i] = 0;
                    res[j] = 0;
                    used[v] = false;
                }
            }
        }
        return false;
    };

    backtrack(0);
    return res;
};
