/**
 * @param {number[]} nums
 * @return {number}
 */
var minMaxGame = function(nums) {
    let a = nums.slice();
    while (a.length > 1) {
        const b = new Array(a.length / 2);
        for (let i = 0; i < b.length; i++) {
            b[i] = (i % 2 === 0) ? Math.min(a[2 * i], a[2 * i + 1]) : Math.max(a[2 * i], a[2 * i + 1]);
        }
        a = b;
    }
    return a[0];
};
