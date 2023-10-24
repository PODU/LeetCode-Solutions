/**
 * @param {number} h
 * @param {number} w
 * @param {number[]} horizontalCuts
 * @param {number[]} verticalCuts
 * @return {number}
 */
// max gap between consecutive sorted cuts (including borders) in
var maxArea = function(h, w, horizontalCuts, verticalCuts) {
    const maxGap = (cuts, end) => {
        cuts.sort((a, b) => a - b);
        let best = end - cuts[cuts.length - 1];
        let prev = 0;
        for (const c of cuts) {
            if (c - prev > best) best = c - prev;
            prev = c;
        }
        return best;
    };
    const gh = maxGap(horizontalCuts, h);
    const gv = maxGap(verticalCuts, w);
    return Number((BigInt(gh) * BigInt(gv)) % 1000000007n);
};
