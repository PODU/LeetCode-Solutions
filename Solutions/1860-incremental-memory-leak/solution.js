/**
 * @param {number} memory1
 * @param {number} memory2
 * @return {number[]}
 */
// simulate second by second. Each second i, allocate i bits to the
var memLeak = function(memory1, memory2) {
    let i = 1;
    while (memory1 >= i || memory2 >= i) {
        if (memory1 >= memory2) {
            if (memory1 < i) break;
            memory1 -= i;
        } else {
            if (memory2 < i) break;
            memory2 -= i;
        }
        i++;
    }
    return [i, memory1, memory2];
};
