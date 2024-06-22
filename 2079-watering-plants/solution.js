/**
 * @param {number[]} plants
 * @param {number} capacity
 * @return {number}
 */
// walk left to right tracking remaining water and current position. To
var wateringPlants = function(plants, capacity) {
    let steps = 0, water = capacity, cur = -1;
    for (let i = 0; i < plants.length; i++) {
        if (water < plants[i]) { steps += (cur + 1) + (i + 1); water = capacity; }
        else steps += i - cur;
        water -= plants[i];
        cur = i;
    }
    return steps;
};
