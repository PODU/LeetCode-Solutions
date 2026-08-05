class FRHeap {
    constructor(cmp) { this.a = []; this.cmp = cmp; }
    size() { return this.a.length; }
    peek() { return this.a[0]; }
    push(x) {
        const a = this.a; a.push(x); let i = a.length - 1;
        while (i > 0) { const p = (i - 1) >> 1; if (this.cmp(a[i], a[p]) < 0) { [a[i], a[p]] = [a[p], a[i]]; i = p; } else break; }
    }
    pop() {
        const a = this.a, top = a[0], last = a.pop();
        if (a.length) {
            a[0] = last; let i = 0; const n = a.length;
            while (true) {
                let l = 2 * i + 1, r = 2 * i + 2, s = i;
                if (l < n && this.cmp(a[l], a[s]) < 0) s = l;
                if (r < n && this.cmp(a[r], a[s]) < 0) s = r;
                if (s !== i) { [a[i], a[s]] = [a[s], a[i]]; i = s; } else break;
            }
        }
        return top;
    }
}
/**
 * @param {string[]} foods
 * @param {string[]} cuisines
 * @param {number[]} ratings
 */
var FoodRatings = function(foods, cuisines, ratings) {
    this.rating = new Map(); // food -> rating
    this.cuisine = new Map(); // food -> cuisine
    this.heaps = new Map(); // cuisine -> FRHeap of [rating, name]
    const cmp = (x, y) => (x[0] !== y[0] ? y[0] - x[0] : (x[1] < y[1] ? -1 : 1));
    for (let i = 0; i < foods.length; i++) {
        this.rating.set(foods[i], ratings[i]);
        this.cuisine.set(foods[i], cuisines[i]);
        if (!this.heaps.has(cuisines[i])) this.heaps.set(cuisines[i], new FRHeap(cmp));
        this.heaps.get(cuisines[i]).push([ratings[i], foods[i]]);
    }
};
/**
 * @param {string} food
 * @param {number} newRating
 * @return {void}
 */
FoodRatings.prototype.changeRating = function(food, newRating) {
    this.rating.set(food, newRating);
    this.heaps.get(this.cuisine.get(food)).push([newRating, food]);
};
/**
 * @param {string} cuisine
 * @return {string}
 */
FoodRatings.prototype.highestRated = function(cuisine) {
    const h = this.heaps.get(cuisine);
    while (h.size()) {
        const [r, name] = h.peek();
        if (this.rating.get(name) === r) return name;
        h.pop();
    }
    return '';
};
