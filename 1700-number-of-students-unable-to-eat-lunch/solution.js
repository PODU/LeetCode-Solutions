/**
 * @param {number[]} students
 * @param {number[]} sandwiches
 * @return {number}
 */
var countStudents = function(students, sandwiches) {
    let count = [0, 0];
    for (const s of students) count[s]++;
    for (let i = 0; i < sandwiches.length; i++) {
        const want = sandwiches[i];
        if (count[want] === 0) return count[0] + count[1];
        count[want]--;
    }
    return 0;
};
