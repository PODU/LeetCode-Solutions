/**
 * @param {number[]} heights
 * @return {number}
 */
var largestRectangleArea = function(heights) {
    const n = heights.length;
    const stack = []; // indices of bars in increasing height order
    let best = 0;

    for (let i = 0; i <= n; i++) {
        const h = i < n ? heights[i] : 0; // sentinel to drain the stack
        while (stack.length && heights[stack[stack.length - 1]] >= h) {
            const height = heights[stack.pop()];
            const left = stack.length ? stack[stack.length - 1] : -1;
            const width = i - left - 1;
            const area = height * width;
            if (area > best) best = area;
        }
        stack.push(i);
    }

    return best;
};
