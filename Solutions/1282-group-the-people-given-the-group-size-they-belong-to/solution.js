/**
 * @param {number[]} groupSizes
 * @return {number[][]}
 */
var groupThePeople = function(groupSizes) {
    const buckets = new Map();
    const out = [];
    groupSizes.forEach((size, person) => {
        if (!buckets.has(size)) buckets.set(size, []);
        const bucket = buckets.get(size);
        bucket.push(person);
        if (bucket.length === size) {
            out.push([...bucket]);
            bucket.length = 0;
        }
    });
    return out;
};
