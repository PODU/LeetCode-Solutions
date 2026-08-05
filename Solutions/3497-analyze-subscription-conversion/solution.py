import pandas as pd
from decimal import Decimal, ROUND_HALF_UP


def analyze_subscription_conversion(user_activity: pd.DataFrame) -> pd.DataFrame:
    trial = user_activity[user_activity['activity_type'] == 'free_trial'].groupby('user_id')['activity_duration'].mean()
    paid = user_activity[user_activity['activity_type'] == 'paid'].groupby('user_id')['activity_duration'].mean()
    users = sorted(set(trial.index) & set(paid.index))

    def hu(v):
        return float(Decimal(str(v)).quantize(Decimal('0.01'), rounding=ROUND_HALF_UP))

    res = pd.DataFrame({'user_id': users})
    res['trial_avg_duration'] = res['user_id'].map(trial).apply(hu)
    res['paid_avg_duration'] = res['user_id'].map(paid).apply(hu)
    return res
