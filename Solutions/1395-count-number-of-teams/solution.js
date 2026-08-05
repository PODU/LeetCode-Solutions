/**
 * @param {number[]} rating
 * @return {number}
 */
var numTeams = function(rating) {
    const n = rating.length;
    let teams = 0;
    for (let j = 0; j < n; j++) {
        let lessL = 0, moreL = 0, lessR = 0, moreR = 0;
        for (let i = 0; i < j; i++) {
            if (rating[i] < rating[j]) lessL++;
            else if (rating[i] > rating[j]) moreL++;
        }
        for (let k = j + 1; k < n; k++) {
            if (rating[k] < rating[j]) lessR++;
            else if (rating[k] > rating[j]) moreR++;
        }
        teams += lessL * moreR + moreL * lessR;
    }
    return teams;
};
