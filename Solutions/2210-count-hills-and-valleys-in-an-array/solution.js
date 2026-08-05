/**
 * @param {number[]} nums
 * @return {number}
 */
var countHillValley = function(nums) {
    const c = [];
    for (const x of nums) if (c.length === 0 || c[c.length - 1] !== x) c.push(x);
    let cnt = 0;
    for (let i = 1; i + 1 < c.length; i++) {
        if ((c[i] > c[i - 1] && c[i] > c[i + 1]) || (c[i] < c[i - 1] && c[i] < c[i + 1])) cnt++;
    }
    return cnt;
};
