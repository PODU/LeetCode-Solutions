/**
 * @param {number[]} releaseTimes
 * @param {string} keysPressed
 * @return {character}
 */
var slowestKey = function(releaseTimes, keysPressed) {
    let ans = keysPressed[0], maxDur = releaseTimes[0];
    for (let i = 1; i < releaseTimes.length; i++) {
        const dur = releaseTimes[i] - releaseTimes[i - 1];
        if (dur > maxDur || (dur === maxDur && keysPressed[i] > ans)) {
            maxDur = dur;
            ans = keysPressed[i];
        }
    }
    return ans;
};
