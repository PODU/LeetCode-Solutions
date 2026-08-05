/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number}
 */
// XOR distributes over AND, so
var getXORSum = function(arr1, arr2) {
    let x1 = 0, x2 = 0;
    for (const a of arr1) x1 ^= a;
    for (const b of arr2) x2 ^= b;
    return x1 & x2;
};
