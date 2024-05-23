/**
 * @param {number[][]} rectangles
 * @return {number}
 */
var interchangeableRectangles = function(rectangles) {
    const gcd = (a, b) => { while (b) { const t = a % b; a = b; b = t; } return a; };
    const map = new Map();
    let ans = 0;
    for (const [w, h] of rectangles) {
        const g = gcd(w, h);
        const key = (w / g) + '/' + (h / g);
        const c = map.get(key) || 0;
        ans += c;
        map.set(key, c + 1);
    }
    return ans;
};
