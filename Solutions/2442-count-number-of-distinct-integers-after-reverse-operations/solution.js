/**
 * @param {number[]} nums
 * @return {number}
 */
// add every original number and the numeric reverse of its digits to a set (reversing
var countDistinctIntegers = function(nums) {
    const set = new Set();
    const rev = (x) => Number(String(x).split('').reverse().join(''));
    for (const x of nums) { set.add(x); set.add(rev(x)); }
    return set.size;
};
