/**
 * @param {number} n
 * @return {number[]}
 */
var lexicalOrder = function(n) {
    var result = new Array(n);
    var curr = 1;
    for (var i = 0; i < n; i++) {
        result[i] = curr;
        if (curr * 10 <= n) {
            curr *= 10;
        } else {
            while (curr % 10 === 9 || curr + 1 > n) {
                curr = Math.floor(curr / 10);
            }
            curr++;
        }
    }
    return result;
};
