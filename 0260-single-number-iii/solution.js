/**
 * @param {number[]} nums
 * @return {number[]}
 */
var singleNumber = function(nums) {
    let xorAll = 0;
    for (const num of nums) {
        xorAll ^= num;
    }

    const diff = xorAll & -xorAll;

    let x = 0;
    let y = 0;
    for (const num of nums) {
        if (num & diff) {
            x ^= num;
        } else {
            y ^= num;
        }
    }

    return [x, y];
};
