-- order each student's sessions by date

WITH ordered AS (
    SELECT
        student_id, subject, hours_studied,
        ROW_NUMBER() OVER (PARTITION BY student_id ORDER BY session_date) AS rn,
        DATEDIFF(session_date, LAG(session_date) OVER (PARTITION BY student_id ORDER BY session_date)) AS gap
    FROM study_sessions
),
agg AS (
    SELECT student_id, COUNT(*) AS n, MAX(COALESCE(gap, 0)) AS maxgap, SUM(hours_studied) AS total_hours
    FROM ordered GROUP BY student_id
),
firstsub AS (
    SELECT student_id, subject AS fsub FROM ordered WHERE rn = 1
),
period AS (
    SELECT o.student_id, MIN(o.rn) - 1 AS p
    FROM ordered o
    JOIN firstsub f ON f.student_id = o.student_id AND o.subject = f.fsub
    WHERE o.rn > 1
    GROUP BY o.student_id
),
blockdistinct AS (
    SELECT o.student_id, COUNT(DISTINCT o.subject) AS d
    FROM ordered o JOIN period p ON p.student_id = o.student_id
    WHERE o.rn <= p.p
    GROUP BY o.student_id
),
mismatch AS (
    SELECT DISTINCT o1.student_id
    FROM ordered o1
    JOIN period p ON p.student_id = o1.student_id
    JOIN ordered o2 ON o2.student_id = o1.student_id AND o2.rn = MOD(o1.rn - 1, p.p) + 1
    WHERE o1.subject <> o2.subject
)
SELECT
    s.student_id,
    s.student_name,
    s.major,
    p.p AS cycle_length,
    a.total_hours AS total_study_hours
FROM students s
JOIN period p ON p.student_id = s.student_id
JOIN agg a ON a.student_id = s.student_id
JOIN blockdistinct b ON b.student_id = s.student_id
WHERE p.p >= 3
  AND b.d = p.p
  AND a.n >= 2 * p.p
  AND a.maxgap <= 2
  AND s.student_id NOT IN (SELECT student_id FROM mismatch)
ORDER BY cycle_length DESC, total_study_hours DESC;
