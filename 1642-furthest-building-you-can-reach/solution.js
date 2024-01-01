/**
 * @param {number[]} heights
 * @param {number} bricks
 * @param {number} ladders
 * @return {number}
 */
var furthestBuilding = function(heights, bricks, ladders) {
    // min-heap of climb sizes
    const hp = [];
    const push = v => {
        hp.push(v);
        let i = hp.length - 1;
        while (i > 0) {
            const p = (i - 1) >> 1;
            if (hp[p] <= hp[i]) break;
            [hp[p], hp[i]] = [hp[i], hp[p]]; i = p;
        }
    };
    const pop = () => {
        const top = hp[0], last = hp.pop();
        if (hp.length) {
            hp[0] = last;
            let i = 0;
            while (2 * i + 1 < hp.length) {
                let c = 2 * i + 1;
                if (c + 1 < hp.length && hp[c + 1] < hp[c]) c++;
                if (hp[i] <= hp[c]) break;
                [hp[i], hp[c]] = [hp[c], hp[i]]; i = c;
            }
        }
        return top;
    };
    for (let i = 0; i + 1 < heights.length; i++) {
        const diff = heights[i + 1] - heights[i];
        if (diff <= 0) continue;
        push(diff);
        if (hp.length > ladders) {
            bricks -= pop();
            if (bricks < 0) return i;
        }
    }
    return heights.length - 1;
};
