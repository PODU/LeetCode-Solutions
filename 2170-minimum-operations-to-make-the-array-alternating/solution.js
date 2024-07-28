/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumOperations = function(nums) {
    const n = nums.length;
    const cE = new Map(), cO = new Map();
    for (let i = 0; i < n; i++) {
        const m = i % 2 === 0 ? cE : cO;
        m.set(nums[i], (m.get(nums[i]) || 0) + 1);
    }
    const top2 = (m) => {
        let a = [0, 0], b = [0, 0];
        for (const [v, f] of m) {
            if (f > a[1]) { b = a; a = [v, f]; }
            else if (f > b[1]) { b = [v, f]; }
        }
        return [a, b];
    };
    const [e1, e2] = top2(cE), [o1, o2] = top2(cO);
    const keep = e1[0] !== o1[0] ? e1[1] + o1[1] : Math.max(e1[1] + o2[1], e2[1] + o1[1]);
    return n - keep;
};
