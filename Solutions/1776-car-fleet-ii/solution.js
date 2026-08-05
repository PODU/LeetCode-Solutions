/**
 * @param {number[][]} cars
 * @return {number[]}
 */
// process cars right to left with a monotonic stack of candidate cars
var getCollisionTimes = function(cars) {
    const n = cars.length;
    const answer = new Array(n).fill(-1);
    const stack = []; // indices of cars ahead, positions increasing
    for (let i = n - 1; i >= 0; i--) {
        const [pi, si] = cars[i];
        while (stack.length) {
            const j = stack[stack.length - 1];
            const [pj, sj] = cars[j];
            if (si <= sj) { stack.pop(); continue; } // can never catch a same/faster car
            const t = (pj - pi) / (si - sj);
            if (answer[j] > 0 && t > answer[j]) { stack.pop(); continue; } // j gone before reach
            break;
        }
        if (stack.length) {
            const j = stack[stack.length - 1];
            answer[i] = (cars[j][0] - pi) / (si - cars[j][1]);
        }
        stack.push(i);
    }
    return answer;
};
