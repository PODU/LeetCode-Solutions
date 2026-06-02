# 3859. Count Subarrays With K Distinct Integers

**Difficulty:** Hard
**Topics:** Array, Hash Table, Sliding Window, Counting
**Link:** https://leetcode.com/problems/count-subarrays-with-k-distinct-integers/

## Problem

For each r, l is valid iff l is in [A, B) (exactly k distinct via the two classic pointers) and l <= p_w for every window value w, where p_w is the m-th last occurrence of w (count >= m). Track min p_w over the window's value set with a lazy min-heap keyed by per-value versions. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
