/**
 * @param {number[][]} rooms
 * @param {number[][]} queries
 * @return {number[]}
 */
var closestRoom = function(rooms, queries) {
    const ids = rooms.map((r) => r[0]).sort((a, b) => a - b);
    const m = ids.length;
    const pos = new Map();
    for (let i = 0; i < m; i++) pos.set(ids[i], i);

    const bit = new Int32Array(m + 1);
    let present = 0;
    const bitAdd = (i) => { for (i++; i <= m; i += i & -i) bit[i]++; };
    const bitSum = (i) => { let s = 0; for (; i > 0; i -= i & -i) s += bit[i]; return s; }; // sum of [1..i] (0-indexed prefix count of first i ids)
    const LOG = Math.ceil(Math.log2(m + 1)) | 0;
    const bitKth = (k) => { // 1-indexed present element -> sorted index (0-based)
        let idx = 0;
        for (let j = LOG; j >= 0; j--) {
            const nxt = idx + (1 << j);
            if (nxt <= m && bit[nxt] < k) { idx = nxt; k -= bit[nxt]; }
        }
        return idx; // 0-based sorted index of the kth present
    };
    // number of ids <= v
    const countLE = (v) => {
        let lo = 0, hi = m;
        while (lo < hi) { const mid = (lo + hi) >> 1; if (ids[mid] <= v) lo = mid + 1; else hi = mid; }
        return lo;
    };

    const roomsSorted = [...rooms].sort((a, b) => b[1] - a[1]);
    const q = queries.map((x, i) => [x[0], x[1], i]).sort((a, b) => b[1] - a[1]);

    const answer = new Array(queries.length).fill(-1);
    let rp = 0;
    for (const [preferred, minSize, qi] of q) {
        while (rp < roomsSorted.length && roomsSorted[rp][1] >= minSize) {
            bitAdd(pos.get(roomsSorted[rp][0]));
            present++;
            rp++;
        }
        if (present === 0) continue;
        const hi = countLE(preferred); // ids at sorted indices [0, hi-1] are <= preferred
        const c = bitSum(hi); // present count among those
        let best = -1, bestDist = Infinity;
        if (c > 0) {
            const id = ids[bitKth(c)]; // largest present id <= preferred
            const d = Math.abs(id - preferred);
            if (d < bestDist || (d === bestDist && id < best)) { bestDist = d; best = id; }
        }
        if (c < present) {
            const id = ids[bitKth(c + 1)]; // smallest present id > preferred
            const d = Math.abs(id - preferred);
            if (d < bestDist || (d === bestDist && id < best)) { bestDist = d; best = id; }
        }
        answer[qi] = best;
    }
    return answer;
};
