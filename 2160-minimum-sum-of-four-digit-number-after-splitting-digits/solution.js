/**
 * @param {number} num
 * @return {number}
 */
var minimumSum = function(num) {
    const ds = ('' + num).split('').map(Number).sort((a, b) => a - b);
    return (ds[0] + ds[1]) * 10 + ds[2] + ds[3];
};
