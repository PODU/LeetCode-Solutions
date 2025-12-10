import pandas as pd


def find_invalid_ips(logs: pd.DataFrame) -> pd.DataFrame:
    def is_invalid(ip):
        parts = ip.split('.')
        if len(parts) != 4:
            return True
        for o in parts:
            if o.isdigit():
                if len(o) > 1 and o[0] == '0':
                    return True
                if int(o) > 255:
                    return True
        return False

    inv = logs[logs['ip'].apply(is_invalid)]
    res = inv.groupby('ip').size().reset_index(name='invalid_count')
    return res.sort_values(['invalid_count', 'ip'], ascending=[False, False]).reset_index(drop=True)
