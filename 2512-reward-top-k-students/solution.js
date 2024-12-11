/**
 * @param {string[]} positive_feedback
 * @param {string[]} negative_feedback
 * @param {string[]} report
 * @param {number[]} student_id
 * @param {number} k
 * @return {number[]}
 */
var topStudents = function(positive_feedback, negative_feedback, report, student_id, k) {
    const pos = new Set(positive_feedback);
    const neg = new Set(negative_feedback);
    const students = [];
    for (let i = 0; i < report.length; i++) {
        let score = 0;
        for (const w of report[i].split(' ')) {
            if (pos.has(w)) score += 3;
            else if (neg.has(w)) score -= 1;
        }
        students.push([score, student_id[i]]);
    }
    students.sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    return students.slice(0, k).map((s) => s[1]);
};
