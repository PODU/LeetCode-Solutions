/**
 * @param {string[]} operations
 * @return {number}
 */
// each operation string contains either '+' (increment) or '-'
var finalValueAfterOperations = function(operations) {
    let x = 0;
    for (const op of operations) op.includes('+') ? x++ : x--;
    return x;
};
