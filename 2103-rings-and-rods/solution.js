/**
 * @param {string} rings
 * @return {number}
 */
// for each color-position pair, record the color on that rod (a set per
var countPoints = function(rings) {
    const rod = Array.from({ length: 10 }, () => new Set());
    for (let i = 0; i < rings.length; i += 2) rod[+rings[i + 1]].add(rings[i]);
    let cnt = 0;
    for (const s of rod) if (s.size === 3) cnt++;
    return cnt;
};
