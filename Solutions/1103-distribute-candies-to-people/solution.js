/**
 * @param {number} candies
 * @param {number} num_people
 * @return {number[]}
 */
var distributeCandies = function(candies, num_people) {
    const out = new Array(num_people).fill(0);
    let give = 1;
    let i = 0;
    while (candies > 0) {
        out[i % num_people] += Math.min(give, candies);
        candies -= give;
        give++;
        i++;
    }
    return out;
};
