cat words.txt | tr -s ' ' '\n' | grep -v '^$' | sort | uniq -c | sort -rn | awk '{print $2, $1}'
