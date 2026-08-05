/**
 * @param {number[][]} img1
 * @param {number[][]} img2
 * @return {number}
 */
// collect coordinates of 1s in each image
var largestOverlap = function(img1, img2) {
    const n = img1.length;
    const ones1 = [];
    const ones2 = [];

    for (let r = 0; r < n; r++) {
        for (let c = 0; c < n; c++) {
            if (img1[r][c] === 1) ones1.push([r, c]);
            if (img2[r][c] === 1) ones2.push([r, c]);
        }
    }

    const votes = new Map();
    let best = 0;

    for (const [ar, ac] of ones1) {
        for (const [br, bc] of ones2) {
            const key = (br - ar) * (2 * n) + (bc - ac);
            const count = (votes.get(key) || 0) + 1;
            votes.set(key, count);
            if (count > best) best = count;
        }
    }

    return best;
};
