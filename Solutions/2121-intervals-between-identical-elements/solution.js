/**
 * @param {number[]} arr
 * @return {number[]}
 */
var getDistances = function(arr) {
    const n = arr.length;
    const res = new Array(n).fill(0);
    const groups = new Map();
    for (let i = 0; i < n; i++) {
        if (!groups.has(arr[i])) groups.set(arr[i], []);
        groups.get(arr[i]).push(i);
    }
    for (const idxs of groups.values()) {
        const g = idxs.length;
        const pre = new Array(g + 1).fill(0);
        for (let i = 0; i < g; i++) pre[i + 1] = pre[i] + idxs[i];
        for (let i = 0; i < g; i++) {
            const left = idxs[i] * i - pre[i];
            const right = (pre[g] - pre[i + 1]) - idxs[i] * (g - 1 - i);
            res[idxs[i]] = left + right;
        }
    }
    return res;
};
