/**
 * @param {number[][]} groups
 * @param {number[]} nums
 * @return {boolean}
 */
// greedily match the groups in order. Scan nums with a pointer; at
var canChoose = function(groups, nums) {
    let g = 0, i = 0;
    const n = nums.length;
    while (g < groups.length && i < n) {
        const group = groups[g];
        const len = group.length;
        let match = i + len <= n;
        if (match) {
            for (let k = 0; k < len; k++) {
                if (nums[i + k] !== group[k]) { match = false; break; }
            }
        }
        if (match) { i += len; g++; }
        else i++;
    }
    return g === groups.length;
};
