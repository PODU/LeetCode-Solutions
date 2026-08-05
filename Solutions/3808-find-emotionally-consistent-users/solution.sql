# Per-user reaction counts; dominant = most frequent (alphabetical on ties);
# keep users with >= 5 reactions and dominant share >= 60%.
WITH counts AS (
  SELECT user_id, reaction, COUNT(*) AS c
  FROM reactions
  GROUP BY user_id, reaction
),
tot AS (
  SELECT user_id, COUNT(*) AS t
  FROM reactions
  GROUP BY user_id
  HAVING COUNT(*) >= 5
),
ranked AS (
  SELECT c.user_id, c.reaction, c.c, t.t,
         ROW_NUMBER() OVER (PARTITION BY c.user_id ORDER BY c.c DESC, c.reaction ASC) AS rn
  FROM counts c
  JOIN tot t ON c.user_id = t.user_id
)
SELECT user_id,
       reaction AS dominant_reaction,
       ROUND(c / t, 2) AS reaction_ratio
FROM ranked
WHERE rn = 1 AND c >= 0.6 * t
ORDER BY reaction_ratio DESC, user_id ASC;
