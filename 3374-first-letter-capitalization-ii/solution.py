import pandas as pd
import re


def capitalize_content(user_content: pd.DataFrame) -> pd.DataFrame:
    def cap1(x):
        return (x[0].upper() + x[1:].lower()) if x else x

    def general(w):
        if not w:
            return w
        head = w[0].upper() if w[0].isalpha() else w[0]
        return head + w[1:].lower()

    def word(w):
        if re.fullmatch(r'[A-Za-z]+(?:-[A-Za-z]+)+', w):
            return '-'.join(cap1(p) for p in w.split('-'))
        return general(w)

    def cap(text):
        return ''.join(tok if (tok == '' or tok.isspace()) else word(tok)
                       for tok in re.split(r'(\s+)', text))

    df = user_content.rename(columns={'content_text': 'original_text'})
    df['converted_text'] = df['original_text'].apply(cap)
    return df[['content_id', 'original_text', 'converted_text']]
