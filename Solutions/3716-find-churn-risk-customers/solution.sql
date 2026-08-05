WITH e AS (
  SELECT
    user_id, event_type, plan_name, monthly_amount,
    ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY event_date DESC, event_id DESC) AS rn_last,
    MAX(monthly_amount) OVER (PARTITION BY user_id) AS max_amt,
    SUM(event_type = 'downgrade') OVER (PARTITION BY user_id) AS num_down,
    DATEDIFF(MAX(event_date) OVER (PARTITION BY user_id),
             MIN(event_date) OVER (PARTITION BY user_id)) AS days_sub
  FROM subscription_events
)
SELECT
  user_id,
  plan_name AS current_plan,
  monthly_amount AS current_monthly_amount,
  max_amt AS max_historical_amount,
  days_sub AS days_as_subscriber
FROM e
WHERE rn_last = 1
  AND event_type <> 'cancel'
  AND num_down >= 1
  AND monthly_amount < 0.5 * max_amt
  AND days_sub >= 60
ORDER BY days_as_subscriber DESC, user_id ASC;
