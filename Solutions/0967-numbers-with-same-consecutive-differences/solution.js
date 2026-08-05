/**
 * @param {number} n
 * @param {number} k
 * @return {number[]}
 */
var numsSameConsecDiff = function(n, k) {
    let level = [1, 2, 3, 4, 5, 6, 7, 8, 9];
    for (let len = 1; len < n; len++) {
        const next = [];
        for (const num of level) {
            const last = num % 10;
            if (last + k <= 9) next.push(num * 10 + last + k);
            if (k !== 0 && last - k >= 0) next.push(num * 10 + last - k);
        }
        level = next;
    }
    return level;
};
