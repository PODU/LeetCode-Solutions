/**
 * @param {number[]} plantTime
 * @param {number[]} growTime
 * @return {number}
 */
var earliestFullBloom = function(plantTime, growTime) {
    const n = plantTime.length;
    const idx = [...Array(n).keys()].sort((a, b) => growTime[b] - growTime[a]);
    let t = 0, ans = 0;
    for (const i of idx) {
        t += plantTime[i];
        if (t + growTime[i] > ans) ans = t + growTime[i];
    }
    return ans;
};
