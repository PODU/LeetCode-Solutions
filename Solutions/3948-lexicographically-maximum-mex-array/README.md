# 3948. Lexicographically Maximum MEX Array

**Difficulty:** Hard
**Topics:** Array, Hash Table, Greedy, Queue
**Link:** https://leetcode.com/problems/lexicographically-maximum-mex-array/

## Problem

Prefix MEX is nondecreasing, so the max first value is the MEX M of the whole remaining array; taking the shortest prefix achieving M leaves the most material for later entries (equal-or-longer results are lex >=). Shortest prefix = past the first occurrence of every v < M (M=0 -> k=1). Maintain counts, per-value occurrence pointers, and a lazily-decreasing current MEX under deletions. O(n) amortized (sum of M <= n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
