/**
 * @param {number[]} nums
 * @param {number[]} target
 * @return {number}
 */
var makeSimilar = function(nums, target) {
    const split = (arr) => {
        const even = [], odd = [];
        for (const x of arr) (x % 2 === 0 ? even : odd).push(x);
        even.sort((a, b) => a - b);
        odd.sort((a, b) => a - b);
        return [even, odd];
    };
    const [ne, no] = split(nums), [te, to] = split(target);
    let inc = 0;
    for (let i = 0; i < ne.length; i++) { const d = te[i] - ne[i]; if (d > 0) inc += d; }
    for (let i = 0; i < no.length; i++) { const d = to[i] - no[i]; if (d > 0) inc += d; }
    return inc / 2;
};
