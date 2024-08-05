/**
 * @param {number[]} mapping
 * @param {number[]} nums
 * @return {number[]}
 */
var sortJumbled = function(mapping, nums) {
    const mapped = (x) => {
        if (x === 0) return mapping[0];
        let s = '';
        for (const ch of String(x)) s += mapping[+ch];
        return parseInt(s, 10);
    };
    const idx = nums.map((v, i) => [mapped(v), i]);
    idx.sort((a, b) => a[0] - b[0] || a[1] - b[1]);
    return idx.map(([, i]) => nums[i]);
};
