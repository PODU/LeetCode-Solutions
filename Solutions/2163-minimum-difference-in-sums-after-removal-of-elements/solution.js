/**
 * @param {number[]} nums
 * @return {number}
 */
var minimumDifference = function(nums) {
    const N = nums.length, n = N / 3;
    const maxH = [];
    const pushMax = (x) => { maxH.push(x); let i = maxH.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (maxH[i] > maxH[p]) { const t = maxH[i]; maxH[i] = maxH[p]; maxH[p] = t; i = p; } else break; } };
    const popMax = () => { const top = maxH[0], last = maxH.pop(); if (maxH.length) { maxH[0] = last; let i = 0, m = maxH.length; for (;;) { let l = 2 * i + 1, r = l + 1, b = i; if (l < m && maxH[l] > maxH[b]) b = l; if (r < m && maxH[r] > maxH[b]) b = r; if (b === i) break; const t = maxH[i]; maxH[i] = maxH[b]; maxH[b] = t; i = b; } } return top; };
    const leftMin = new Array(N + 1).fill(0);
    let sumL = 0;
    for (let i = 0; i < 2 * n; i++) {
        pushMax(nums[i]); sumL += nums[i];
        if (maxH.length > n) sumL -= popMax();
        if (maxH.length === n) leftMin[i + 1] = sumL;
    }

    const minH = [];
    const pushMin = (x) => { minH.push(x); let i = minH.length - 1; while (i > 0) { const p = (i - 1) >> 1; if (minH[i] < minH[p]) { const t = minH[i]; minH[i] = minH[p]; minH[p] = t; i = p; } else break; } };
    const popMin = () => { const top = minH[0], last = minH.pop(); if (minH.length) { minH[0] = last; let i = 0, m = minH.length; for (;;) { let l = 2 * i + 1, r = l + 1, b = i; if (l < m && minH[l] < minH[b]) b = l; if (r < m && minH[r] < minH[b]) b = r; if (b === i) break; const t = minH[i]; minH[i] = minH[b]; minH[b] = t; i = b; } } return top; };
    const rightMax = new Array(N + 1).fill(0);
    let sumR = 0;
    for (let i = N - 1; i >= n; i--) {
        pushMin(nums[i]); sumR += nums[i];
        if (minH.length > n) sumR -= popMin();
        if (minH.length === n) rightMax[i] = sumR;
    }

    let ans = Infinity;
    for (let i = n; i <= 2 * n; i++) ans = Math.min(ans, leftMin[i] - rightMax[i]);
    return ans;
};
