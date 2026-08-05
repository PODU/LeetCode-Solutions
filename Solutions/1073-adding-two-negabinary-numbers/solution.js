/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
// add from the least significant end with carry in {-1, 0, 1}:
var addNegabinary = function(arr1, arr2) {
    const out = [];
    let i = arr1.length - 1;
    let j = arr2.length - 1;
    let carry = 0;

    while (i >= 0 || j >= 0 || carry !== 0) {
        const s = (i >= 0 ? arr1[i--] : 0) + (j >= 0 ? arr2[j--] : 0) + carry;
        out.push(s & 1);
        carry = -(s >> 1);
    }

    while (out.length > 1 && out[out.length - 1] === 0) out.pop();
    return out.reverse();
};
