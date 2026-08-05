# 3739. Count Subarrays With Majority Element II

**Difficulty:** Hard
**Topics:** Array, Hash Table, Divide and Conquer, Segment Tree, Merge Sort, Prefix Sum
**Link:** https://leetcode.com/problems/count-subarrays-with-majority-element-ii/

## Problem

Map target -> +1, other -> -1; majority <=> prefix P[j] > P[i] for the subarray (i, j]. Count such pairs with a BIT over shifted prefix values. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
