# Write your MySQL query statement below
# Managers are employees with >=1 direct report. Self-join on reports_to,
# count direct reports and average their age (rounded).
SELECT e.employee_id,
       e.name,
       COUNT(r.employee_id) AS reports_count,
       ROUND(AVG(r.age))    AS average_age
FROM Employees e
JOIN Employees r ON r.reports_to = e.employee_id
GROUP BY e.employee_id, e.name
ORDER BY e.employee_id;
