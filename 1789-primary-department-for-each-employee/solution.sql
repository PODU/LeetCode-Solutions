# Write your MySQL query statement below
# Primary department: the row flagged 'Y', or the sole department when only one.
SELECT employee_id, department_id
FROM Employee
WHERE primary_flag = 'Y'
UNION
SELECT employee_id, department_id
FROM Employee
GROUP BY employee_id
HAVING COUNT(*) = 1;
