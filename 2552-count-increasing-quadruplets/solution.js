/**
 * @param {number[]} nums
 * @return {number}
 */
var countQuadruplets = function(nums) {
    const n = nums.length;
    let ans = 0;
    const present = new Uint8Array(n + 2);
    const gt = new Int32Array(n + 2); // gt[v] = # of l>k with nums[l] > v
    for (let k = 0; k < n; k++) {
        present.fill(0);
        for (let l = k + 1; l < n; l++) present[nums[l]] = 1;
        for (let v = n - 1; v >= 0; v--) gt[v] = gt[v + 1] + present[v + 1];

        let less = 0; // # i<j with nums[i] < nums[k]
        for (let j = 0; j < k; j++) {
            if (nums[j] < nums[k]) less++;
            else if (nums[j] > nums[k]) ans += less * gt[nums[j]];
        }
    }
    return ans;
};
