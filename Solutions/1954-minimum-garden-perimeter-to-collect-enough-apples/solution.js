/**
 * @param {number} neededApples
 * @return {number}
 */
var minimumPerimeter = function(neededApples) {
    let n = 0, apples = 0;
    while (apples < neededApples) {
        n++;
        apples = 2 * n * (n + 1) * (2 * n + 1);
    }
    return 8 * n;
};
