# 3869. Count Fancy Numbers in a Range

**Difficulty:** Hard
**Topics:** Math, Dynamic Programming
**Link:** https://leetcode.com/problems/count-fancy-numbers-in-a-range/

## Problem

fancy = good (strictly monotone digits) OR digit-sum good. Good numbers are few (~1500): enumerate them for |A| and |A n B|; count digit-sum-good numbers <= N with a (pos, sum, tight) digit DP over the good-sum set. f(r) - f(l-1). O(16 * 145 * 10) per bound.

See LeetCode for the full statement, examples, and constraints.

## Solution

See [solution.js](./solution.js). Verdict: **Accepted**.
