import pandas as pd


def analyze_dna_patterns(samples: pd.DataFrame) -> pd.DataFrame:
    seq = samples['dna_sequence']
    out = samples.copy()
    out['has_start'] = seq.str.startswith('ATG').astype(int)
    out['has_stop'] = seq.str[-3:].isin(['TAA', 'TAG', 'TGA']).astype(int)
    out['has_atat'] = seq.str.contains('ATAT', regex=False).astype(int)
    out['has_ggg'] = seq.str.contains('GGG', regex=False).astype(int)
    cols = ['sample_id', 'dna_sequence', 'species', 'has_start', 'has_stop', 'has_atat', 'has_ggg']
    return out.sort_values('sample_id')[cols]
