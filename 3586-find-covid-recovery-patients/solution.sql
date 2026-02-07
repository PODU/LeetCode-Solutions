WITH fp AS (
    SELECT patient_id, MIN(test_date) AS first_pos
    FROM covid_tests
    WHERE result = 'Positive'
    GROUP BY patient_id
),
fn AS (
    SELECT c.patient_id, MIN(c.test_date) AS first_neg
    FROM covid_tests c
    JOIN fp ON fp.patient_id = c.patient_id
    WHERE c.result = 'Negative' AND c.test_date > fp.first_pos
    GROUP BY c.patient_id
)
SELECT
    p.patient_id,
    p.patient_name,
    p.age,
    DATEDIFF(fn.first_neg, fp.first_pos) AS recovery_time
FROM patients p
JOIN fp ON fp.patient_id = p.patient_id
JOIN fn ON fn.patient_id = p.patient_id
ORDER BY recovery_time ASC, p.patient_name ASC;
