/**
 * @param {number[][]} restaurants
 * @param {number} veganFriendly
 * @param {number} maxPrice
 * @param {number} maxDistance
 * @return {number[]}
 */
var filterRestaurants = function(restaurants, veganFriendly, maxPrice, maxDistance) {
    return restaurants
        .filter(([, , vegan, price, distance]) =>
            (veganFriendly === 0 || vegan === 1) &&
            price <= maxPrice && distance <= maxDistance)
        .sort((a, b) => b[1] - a[1] || b[0] - a[0])
        .map(([id]) => id);
};
