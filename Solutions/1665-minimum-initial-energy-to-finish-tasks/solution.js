/**
 * @param {number[][]} tasks
 * @return {number}
 */
// process tasks in order of decreasing (minimum - actual). The
var minimumEffort = function(tasks) {
    tasks.sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]));
    let spent = 0, required = 0;
    for (const [actual, min] of tasks) {
        required = Math.max(required, spent + min);
        spent += actual;
    }
    return required;
};
