/**
 * @param {string[]} recipes
 * @param {string[][]} ingredients
 * @param {string[]} supplies
 * @return {string[]}
 */
// A recipe becomes makeable once all its ingredients are available, where
var findAllRecipes = function(recipes, ingredients, supplies) {
    const supply = new Set(supplies);
    const made = new Array(recipes.length).fill(false);
    let changed = true;
    while (changed) {
        changed = false;
        for (let i = 0; i < recipes.length; i++) {
            if (made[i] || supply.has(recipes[i])) continue;
            if (ingredients[i].every((ing) => supply.has(ing))) {
                made[i] = true;
                supply.add(recipes[i]);
                changed = true;
            }
        }
    }
    const res = [];
    for (let i = 0; i < recipes.length; i++) if (made[i]) res.push(recipes[i]);
    return res;
};
