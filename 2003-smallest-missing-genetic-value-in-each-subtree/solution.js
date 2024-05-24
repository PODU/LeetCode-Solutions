/**
 * @param {number[]} parents
 * @param {number[]} nums
 * @return {number[]}
 */
// genetic values are distinct, so a subtree can only be missing a value
var smallestMissingValueSubtree = function(parents, nums) {
    const n = parents.length;
    const ans = new Array(n).fill(1);
    const children = Array.from({ length: n }, () => []);
    for (let i = 1; i < n; i++) children[parents[i]].push(i);

    let node = -1;
    for (let i = 0; i < n; i++) if (nums[i] === 1) { node = i; break; }
    if (node === -1) return ans; // no value 1 => every subtree is missing 1

    const seen = new Uint8Array(100002);
    let miss = 1, prev = -1;
    while (node !== -1) {
        const stack = [node];
        while (stack.length) {
            const x = stack.pop();
            if (nums[x] <= 100001 && seen[nums[x]]) continue;
            seen[nums[x]] = 1;
            for (const c of children[x]) if (c !== prev) stack.push(c);
        }
        while (seen[miss]) miss++;
        ans[node] = miss;
        prev = node;
        node = parents[node];
    }
    return ans;
};
