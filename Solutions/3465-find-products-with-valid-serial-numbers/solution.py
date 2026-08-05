import pandas as pd


def find_valid_serial_products(products: pd.DataFrame) -> pd.DataFrame:
    mask = products['description'].str.contains(r'(?<![A-Za-z0-9])SN\d{4}-\d{4}(?![A-Za-z0-9])', regex=True, na=False)
    return products[mask].sort_values('product_id')
