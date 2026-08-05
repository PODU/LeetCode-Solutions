/**
 * @param {number} lowLimit
 * @param {number} highLimit
 * @return {number}
 */
var countBalls = function(lowLimit, highLimit) {
    const boxes = new Array(46).fill(0); // max digit sum for <= 1e5 is 45
    let best = 0;
    for (let num = lowLimit; num <= highLimit; num++) {
        let s = 0, x = num;
        while (x > 0) { s += x % 10; x = (x / 10) | 0; }
        boxes[s]++;
        if (boxes[s] > best) best = boxes[s];
    }
    return best;
};
