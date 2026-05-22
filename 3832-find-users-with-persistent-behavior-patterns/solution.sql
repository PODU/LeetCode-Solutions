# Days with exactly one action; gaps-and-islands per (user, action) via
# date - row_number; keep streaks >= 5, best per user.
WITH single AS (
  SELECT user_id, action_date, MAX(action) AS action
  FROM activity
  GROUP BY user_id, action_date
  HAVING COUNT(*) = 1
),
grp AS (
  SELECT user_id, action, action_date,
         DATE_SUB(action_date, INTERVAL ROW_NUMBER() OVER (
           PARTITION BY user_id, action ORDER BY action_date) DAY) AS g
  FROM single
),
streaks AS (
  SELECT user_id, action, COUNT(*) AS streak_length,
         MIN(action_date) AS start_date, MAX(action_date) AS end_date
  FROM grp
  GROUP BY user_id, action, g
  HAVING COUNT(*) >= 5
),
best AS (
  SELECT s.*, ROW_NUMBER() OVER (
    PARTITION BY user_id ORDER BY streak_length DESC, start_date ASC) AS rn
  FROM streaks s
)
SELECT user_id, action, streak_length, start_date, end_date
FROM best
WHERE rn = 1
ORDER BY streak_length DESC, user_id ASC;
