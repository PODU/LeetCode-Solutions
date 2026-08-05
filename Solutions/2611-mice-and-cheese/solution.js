/**
 * @param {number[]} reward1
 * @param {number[]} reward2
 * @param {number} k
 * @return {number}
 */
var miceAndCheese = function(reward1, reward2, k) {
    let total = 0;
    const gains = new Array(reward1.length);
    for (let i = 0; i < reward1.length; i++) {
        total += reward2[i];
        gains[i] = reward1[i] - reward2[i];
    }
    gains.sort((a, b) => b - a);
    for (let i = 0; i < k; i++) total += gains[i];
    return total;
};
