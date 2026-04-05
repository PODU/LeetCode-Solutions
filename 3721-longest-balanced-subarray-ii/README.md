# 3721. Longest Balanced Subarray II

**Difficulty:** Hard
**Topics:** Array, Hash Table, Divide and Conquer, Segment Tree, Prefix Sum
**Link:** https://leetcode.com/problems/longest-balanced-subarray-ii/

## Problem

f(l,r) = distinctEven - distinctOdd of nums[l..r] = sum of +-1 over positions i in [l..r] with prev[i] < l. Sweep r: range-add sign on l in [prev[r]+1 .. r] (segment tree, lazy). Adjacent f(l) differ by <=1, so a node with min<=0<=max contains a zero; descend for leftmost zero in [0..r] -> longest balanced ending at r. O(n log n).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
