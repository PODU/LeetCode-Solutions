/**
 * @param {string[]} votes
 * @return {string}
 */
var rankTeams = function(votes) {
    const teams = votes[0].split('');
    const counts = new Map(teams.map(t => [t, new Array(teams.length).fill(0)]));

    for (const vote of votes) {
        for (let pos = 0; pos < vote.length; pos++) {
            counts.get(vote[pos])[pos]++;
        }
    }

    teams.sort((a, b) => {
        const ca = counts.get(a), cb = counts.get(b);
        for (let i = 0; i < ca.length; i++) {
            if (ca[i] !== cb[i]) return cb[i] - ca[i];
        }
        return a < b ? -1 : 1;
    });
    return teams.join('');
};
