"""
Comprehensive test suite for Longest Valid Parentheses.
Run with: python -m pytest test_longest_valid_parentheses.py -v
"""

import pytest
from longest_valid_parentheses import Solution


class TestLongestValidParentheses:
    def setup_method(self):
        self.sol = Solution()

    # ── Example test cases from the problem ──────────────────────────

    def test_example1(self):
        """(() → 2  — longest is "()" """
        assert self.sol.longestValidParentheses("(()") == 2

    def test_example2(self):
        """)()()) → 4  — longest is "()()" """
        assert self.sol.longestValidParentheses(")()())") == 4

    def test_example3(self):
        """Empty string → 0"""
        assert self.sol.longestValidParentheses("") == 0

    # ── Edge cases ───────────────────────────────────────────────────

    def test_single_open(self):
        assert self.sol.longestValidParentheses("(") == 0

    def test_single_close(self):
        assert self.sol.longestValidParentheses(")") == 0

    def test_two_open(self):
        assert self.sol.longestValidParentheses("((") == 0

    def test_two_close(self):
        assert self.sol.longestValidParentheses("))") == 0

    def test_valid_pair(self):
        assert self.sol.longestValidParentheses("()") == 2

    def test_nested(self):
        """((())) → 6 — entire string is valid"""
        assert self.sol.longestValidParentheses("((()))") == 6

    def test_multiple_nested(self):
        """()(()) → 6 — entire string is valid"""
        assert self.sol.longestValidParentheses("()(())") == 6

    def test_all_open(self):
        assert self.sol.longestValidParentheses("(((((") == 0

    def test_all_close(self):
        assert self.sol.longestValidParentheses(")))))") == 0

    # ── Tricky / common-failure cases ────────────────────────────────

    def test_leading_closes(self):
        """))() → 2"""
        assert self.sol.longestValidParentheses("))()") == 2

    def test_trailing_opens(self):
        """()(( → 2"""
        assert self.sol.longestValidParentheses("()(") == 2

    def test_interleaved(self):
        """)()(()) → 6"""
        assert self.sol.longestValidParentheses(")()(())") == 6

    def test_complex(self):
        """((())()) → 8 — entire string valid"""
        assert self.sol.longestValidParentheses("((())())") == 8

    def test_alternating(self):
        """()()()() → 8"""
        assert self.sol.longestValidParentheses("()()()()") == 8

    def test_two_valid_segments(self):
        """(())(( → 4"""
        assert self.sol.longestValidParentheses("(())(") == 4

    def test_mixed_invalid(self):
        """))((() → 2"""
        assert self.sol.longestValidParentheses("))(()") == 2

    def test_long_valid_in_middle(self):
        """))((()))(( → 6"""
        assert self.sol.longestValidParentheses("))((()))((") == 6

    # ── Boundary / performance ───────────────────────────────────────

    def test_empty_string(self):
        assert self.sol.longestValidParentheses("") == 0

    def test_long_valid(self):
        """A string of 10000 pairs — "()()()...()" """
        s = "()" * 10000
        assert self.sol.longestValidParentheses(s) == 20000

    def test_long_nested(self):
        """A deeply nested string — "(((...)))" """
        s = "(" * 10000 + ")" * 10000
        assert self.sol.longestValidParentheses(s) == 20000

    def test_long_invalid(self):
        """All opens followed by one close → 2"""
        s = "(" * 14999 + ")"
        assert self.sol.longestValidParentheses(s) == 2


if __name__ == "__main__":
    pytest.main([__file__, "-v"])
