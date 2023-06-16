/**
 * @param {number[]} arr1
 * @param {number[]} arr2
 * @return {number[]}
 */
var relativeSortArray = function(arr1, arr2) {
    const rank = new Map();
    arr2.forEach((v, i) => rank.set(v, i));

    return arr1.sort((a, b) => {
        const ra = rank.has(a) ? rank.get(a) : 1000 + a;
        const rb = rank.has(b) ? rank.get(b) : 1000 + b;
        return ra - rb;
    });
};
