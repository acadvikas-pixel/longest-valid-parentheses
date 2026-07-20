"""
Longest Valid Parentheses

Given a string containing just the characters '(' and ')', return the length
of the longest valid (well-formed) parentheses substring.

Approach: Stack-based O(n) solution
- Use a stack initialized with -1 as a base index.
- For '(' → push current index.
- For ')' → pop; if stack is empty, push current index (new base);
  else update max_len = max(max_len, i - stack[-1]).
"""

from typing import List


class Solution:
    def longestValidParentheses(self, s: str) -> int:
        stack: List[int] = [-1]  # base index
        max_len = 0

        for i, ch in enumerate(s):
            if ch == "(":
                stack.append(i)
            else:  # ch == ")"
                stack.pop()
                if not stack:
                    stack.append(i)  # new base for future matches
                else:
                    max_len = max(max_len, i - stack[-1])

        return max_len
