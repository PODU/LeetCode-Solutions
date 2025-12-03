import pandas as pd


def find_valid_emails(users: pd.DataFrame) -> pd.DataFrame:
    mask = users['email'].str.fullmatch(r'[A-Za-z0-9_]+@[A-Za-z]+\.com')
    res = users[mask]
    return res.sort_values('user_id').reset_index(drop=True)
