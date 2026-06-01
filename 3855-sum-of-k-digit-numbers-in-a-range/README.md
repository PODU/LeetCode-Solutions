# 3855. Sum of K-Digit Numbers in a Range

**Difficulty:** Hard
**Topics:** Math, Divide and Conquer, Combinatorics, Number Theory
**Link:** https://leetcode.com/problems/sum-of-k-digit-numbers-in-a-range/

## Problem

Each position contributes digitSum * m^(k-1) * 10^pos, so the total is digitSum * m^(k-1) * repunit(k) mod p. O(log k).

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
