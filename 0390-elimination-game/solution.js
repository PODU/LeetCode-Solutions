/**
 * @param {number} n
 * @return {number}
 */
// track only the head of the surviving list
var lastRemaining = function(n) {
    let head = 1;
    let step = 1;
    let remaining = n;
    let leftToRight = true;
    while (remaining > 1) {
        if (leftToRight || remaining % 2 === 1) {
            head += step;
        }
        step *= 2;
        remaining = Math.floor(remaining / 2);
        leftToRight = !leftToRight;
    }
    return head;
};
