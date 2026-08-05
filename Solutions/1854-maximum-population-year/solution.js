/**
 * @param {number[][]} logs
 * @return {number}
 */
var maximumPopulation = function(logs) {
    const OFFSET = 1950;
    const delta = new Int32Array(101); // years 1950..2050
    for (const [birth, death] of logs) {
        delta[birth - OFFSET]++;
        delta[death - OFFSET]--;
    }
    let running = 0, best = 0, bestYear = OFFSET;
    for (let y = 0; y < 101; y++) {
        running += delta[y];
        if (running > best) { best = running; bestYear = OFFSET + y; }
    }
    return bestYear;
};
