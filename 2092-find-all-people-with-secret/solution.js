/**
 * @param {number} n
 * @param {number[][]} meetings
 * @param {number} firstPerson
 * @return {number[]}
 */
var findAllPeople = function(n, meetings, firstPerson) {
    const par = new Int32Array(n);
    for (let i = 0; i < n; i++) par[i] = i;
    const find = (x) => { while (par[x] !== x) { par[x] = par[par[x]]; x = par[x]; } return x; };
    const uni = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) par[ra] = rb; };
    uni(firstPerson, 0);

    meetings.sort((a, b) => a[2] - b[2]);
    const M = meetings.length;
    let i = 0;
    while (i < M) {
        let j = i;
        const t = meetings[i][2];
        const people = [];
        while (j < M && meetings[j][2] === t) {
            uni(meetings[j][0], meetings[j][1]);
            people.push(meetings[j][0], meetings[j][1]);
            j++;
        }
        const r0 = find(0);
        for (const p of people) if (find(p) !== r0) par[p] = p; // roll back transient links
        i = j;
    }

    const res = [], r0 = find(0);
    for (let k = 0; k < n; k++) if (find(k) === r0) res.push(k);
    return res;
};
