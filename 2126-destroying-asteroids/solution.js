/**
 * @param {number} mass
 * @param {number[]} asteroids
 * @return {boolean}
 */
// greedily collide with asteroids in ascending mass order — smaller ones are
var asteroidsDestroyed = function(mass, asteroids) {
    asteroids.sort((a, b) => a - b);
    let m = mass;
    for (const a of asteroids) {
        if (m < a) return false;
        m += a;
    }
    return true;
};
