// @return a random integer in the range 1 to 7

/**
 * @return {number} a random integer in the range 1 to 10
 */
var rand10 = function() {
    while (true) {
        const idx = (rand7() - 1) * 7 + rand7(); // uniform in [1, 49]
        if (idx <= 40) return (idx % 10) + 1; // uniform in [1, 10]
    }
};
