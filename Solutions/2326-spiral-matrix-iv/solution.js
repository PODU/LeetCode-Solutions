/**
 * @param {ListNode} head
 * @param {number} m
 * @param {number} n
 * @return {number[][]}
 */
var spiralMatrix = function(m, n, head) {
    const grid = Array.from({ length: m }, () => new Array(n).fill(-1));
    let top = 0, bottom = m - 1, left = 0, right = n - 1;
    let cur = head;
    while (cur && top <= bottom && left <= right) {
        for (let c = left; c <= right && cur; c++) { grid[top][c] = cur.val; cur = cur.next; }
        top++;
        for (let r = top; r <= bottom && cur; r++) { grid[r][right] = cur.val; cur = cur.next; }
        right--;
        if (top <= bottom) {
            for (let c = right; c >= left && cur; c--) { grid[bottom][c] = cur.val; cur = cur.next; }
            bottom--;
        }
        if (left <= right) {
            for (let r = bottom; r >= top && cur; r--) { grid[r][left] = cur.val; cur = cur.next; }
            left++;
        }
    }
    return grid;
};
