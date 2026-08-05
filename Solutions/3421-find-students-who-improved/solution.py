import pandas as pd


def find_students_who_improved(scores: pd.DataFrame) -> pd.DataFrame:
    df = scores.sort_values('exam_date')
    grp = df.groupby(['student_id', 'subject'])
    agg = grp.agg(
        first_score=('score', 'first'),
        latest_score=('score', 'last'),
        n=('exam_date', 'nunique'),
    ).reset_index()
    res = agg[(agg['n'] >= 2) & (agg['latest_score'] > agg['first_score'])]
    res = res[['student_id', 'subject', 'first_score', 'latest_score']]
    return res.sort_values(['student_id', 'subject']).reset_index(drop=True)
