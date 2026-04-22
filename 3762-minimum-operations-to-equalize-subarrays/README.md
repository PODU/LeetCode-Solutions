# 3762. Minimum Operations to Equalize Subarrays

**Difficulty:** Hard
**Topics:** Array, Math, Binary Search, Segment Tree, Sorting
**Link:** https://leetcode.com/problems/minimum-operations-to-equalize-subarrays/

## Problem

Feasible iff all residues mod k match in the range (prefix count of residue-breaks). Then cost = sum |a_i - median| / k: persistent segment tree over value ranks supporting "sum of the m smallest in [l,r]" and the m-th value. O((n + q) log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
