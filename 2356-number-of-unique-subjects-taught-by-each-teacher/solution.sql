-- group the Teacher table by teacher_id and count the distinct subject_id

SELECT teacher_id, COUNT(DISTINCT subject_id) AS cnt
FROM Teacher
GROUP BY teacher_id;
