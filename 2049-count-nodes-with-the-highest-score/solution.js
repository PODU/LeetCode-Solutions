/**
 * @param {number[]} parents
 * @return {number}
 */
var countHighestScoreNodes = function(parents) {
    const n = parents.length;
    const children = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) children[parents[i]].push(i);
    const size = new Array(n).fill(1);
    const st = [0];
    const entered = new Array(n).fill(false);
    while (st.length) {
        const u = st[st.length - 1];
        if (!entered[u]) { entered[u] = true; for (const c of children[u]) st.push(c); }
        else { st.pop(); for (const c of children[u]) size[u] += size[c]; }
    }
    let maxScore = 0, cnt = 0;
    for (let u = 0; u < n; u++) {
        let score = 1;
        for (const c of children[u]) score *= size[c];
        const rest = n - size[u];
        if (rest > 0) score *= rest;
        if (score > maxScore) { maxScore = score; cnt = 1; }
        else if (score === maxScore) cnt++;
    }
    return cnt;
};
