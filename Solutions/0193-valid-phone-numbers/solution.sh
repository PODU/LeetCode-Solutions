# valid Phone Numbers: match (xxx) xxx-xxxx or xxx-xxx-xxxx

grep -P '^(\d{3}-|\(\d{3}\) )\d{3}-\d{4}$' file.txt
