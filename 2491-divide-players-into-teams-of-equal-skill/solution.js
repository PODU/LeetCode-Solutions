/**
 * @param {number[]} skill
 * @return {number}
 */
// sort the skills. If every team must have the same total, pair the smallest with the
var dividePlayers = function(skill) {
    skill.sort((a, b) => a - b);
    const n = skill.length;
    const target = skill[0] + skill[n - 1];
    let chem = 0;
    for (let i = 0, j = n - 1; i < j; i++, j--) {
        if (skill[i] + skill[j] !== target) return -1;
        chem += skill[i] * skill[j];
    }
    return chem;
};
