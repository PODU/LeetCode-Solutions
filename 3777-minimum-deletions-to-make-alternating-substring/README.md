# 3777. Minimum Deletions to Make Alternating Substring

**Difficulty:** Hard
**Topics:** String, Segment Tree
**Link:** https://leetcode.com/problems/minimum-deletions-to-make-alternating-substring/

## Problem

Min deletions = number of adjacent equal pairs inside [l, r] (keep one per run). BIT over pair indicator e[i] = (s[i] == s[i+1]); a flip at j only touches e[j-1], e[j]. O((n + q) log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
