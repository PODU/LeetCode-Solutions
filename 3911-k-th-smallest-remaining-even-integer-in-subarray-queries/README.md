# 3911. K-th Smallest Remaining Even Integer in Subarray Queries

**Difficulty:** Hard
**Topics:** Array, Binary Search
**Link:** https://leetcode.com/problems/k-th-smallest-remaining-even-integer-in-subarray-queries/

## Problem

Binary search t: remaining evens <= 2t equals t minus the even elements of the subarray with value <= 2t (index-prefix even counts + value binary search over the sorted nums). O(q log^2).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
