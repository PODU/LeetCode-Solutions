/**
 * @param {number[]} parents
 * @param {number[][]} queries
 * @return {number[]}
 */
// offline DFS with a binary trie holding reference counts. Group the
var maxGeneticDifference = function(parents, queries) {
    const n = parents.length;
    const BITS = 18; // 2^18 = 262144 > 2*10^5
    let root = 0;
    const children = Array.from({ length: n }, () => []);
    for (let i = 0; i < n; i++) {
        if (parents[i] === -1) root = i;
        else children[parents[i]].push(i);
    }

    // queries grouped by node
    const byNode = Array.from({ length: n }, () => []);
    const ans = new Array(queries.length);
    for (let i = 0; i < queries.length; i++) {
        byNode[queries[i][0]].push(i);
    }

    // binary trie with counts; pool sized for n insertions * BITS + root
    const cap = (n + 1) * BITS + 2;
    const child0 = new Int32Array(cap).fill(-1);
    const child1 = new Int32Array(cap).fill(-1);
    const cnt = new Int32Array(cap);
    let next = 1; // node 0 is the trie root

    function insert(val) {
        let cur = 0;
        for (let b = BITS - 1; b >= 0; b--) {
            const bit = (val >> b) & 1;
            if (bit === 0) {
                if (child0[cur] === -1) child0[cur] = next++;
                cur = child0[cur];
            } else {
                if (child1[cur] === -1) child1[cur] = next++;
                cur = child1[cur];
            }
            cnt[cur]++;
        }
    }
    function remove(val) {
        let cur = 0;
        for (let b = BITS - 1; b >= 0; b--) {
            const bit = (val >> b) & 1;
            cur = bit === 0 ? child0[cur] : child1[cur];
            cnt[cur]--;
        }
    }
    function query(val) {
        let cur = 0, res = 0;
        for (let b = BITS - 1; b >= 0; b--) {
            const bit = (val >> b) & 1;
            // prefer the opposite bit to set this bit in the XOR result
            const wantOpp = bit === 0 ? 1 : 0;
            let go = wantOpp === 0 ? child0[cur] : child1[cur];
            if (go !== -1 && cnt[go] > 0) {
                res |= (1 << b);
                cur = go;
            } else {
                cur = bit === 0 ? child0[cur] : child1[cur];
            }
        }
        return res;
    }

    const stack = [[root, 0]];
    while (stack.length) {
        const frame = stack[stack.length - 1];
        const node = frame[0];
        if (frame[1] === 0) {
            frame[1] = 1;
            insert(node);
            for (const qi of byNode[node]) ans[qi] = query(queries[qi][1]);
            for (const ch of children[node]) stack.push([ch, 0]);
        } else {
            stack.pop();
            remove(node);
        }
    }
    return ans;
};
