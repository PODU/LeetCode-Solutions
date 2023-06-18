/**
 * @param {string[]} req_skills
 * @param {string[][]} people
 * @return {number[]}
 */
// bitmask DP over skill sets. dp[mask] = smallest team covering
var smallestSufficientTeam = function(req_skills, people) {
    const skillBit = new Map();
    req_skills.forEach((s, i) => skillBit.set(s, i));
    const full = (1 << req_skills.length) - 1;

    const personMask = people.map(list => {
        let m = 0;
        for (const s of list) {
            if (skillBit.has(s)) m |= 1 << skillBit.get(s);
        }
        return m;
    });

    const dp = new Array(full + 1).fill(null); // mask -> team array
    dp[0] = [];

    for (let mask = 0; mask <= full; mask++) {
        if (dp[mask] === null) continue;
        for (let p = 0; p < people.length; p++) {
            const next = mask | personMask[p];
            if (next === mask) continue;
            if (dp[next] === null || dp[next].length > dp[mask].length + 1) {
                dp[next] = [...dp[mask], p];
            }
        }
    }
    return dp[full];
};
