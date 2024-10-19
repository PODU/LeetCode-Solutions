/**
 * @param {number} initialEnergy
 * @param {number} initialExperience
 * @param {number[]} energy
 * @param {number[]} experience
 * @return {number}
 */
var minNumberOfHours = function(initialEnergy, initialExperience, energy, experience) {
    let totalEnergy = 0;
    for (const e of energy) totalEnergy += e;
    const energyTrain = Math.max(0, totalEnergy + 1 - initialEnergy);

    let exp = initialExperience, expTrain = 0;
    for (const x of experience) {
        if (exp <= x) { expTrain += x + 1 - exp; exp = x + 1; }
        exp += x;
    }
    return energyTrain + expTrain;
};
