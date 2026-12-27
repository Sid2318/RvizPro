#include <bits/stdc++.h>
using namespace std;

class Solution {
private:
    int recur(int i, int j, string s, string t) {
        if (j == 0) {
            return i;
        }
        if (i == 0) {
            return j;
        }

        if (s[i - 1] == t[j - 1]) {
            return 0 + recur(i - 1, j - 1, s, t);
        }

        int insert = 1 + recur(i, j - 1, s, t);
        int deletion = 1 + recur(i - 1, j, s, t);
        int replace = 1 + recur(i - 1, j - 1, s, t);

        return min(insert, min(deletion, replace));
    }

    int memo(int i, int j, string s, string t, vector<vector<int>>& dp) {
        if (j == 0) {
            return i;
        }
        if (i == 0) {
            return j;
        }

        if (dp[i][j] != -1) {
            return dp[i][j];
        }

        if (s[i - 1] == t[j - 1]) {
            return dp[i][j] = 0 + memo(i - 1, j - 1, s, t, dp);
        }

        int insert = 1 + memo(i, j - 1, s, t, dp);
        int deletion = 1 + memo(i - 1, j, s, t, dp);
        int replace = 1 + memo(i - 1, j - 1, s, t, dp);

        return dp[i][j] = min(insert, min(deletion, replace));
    }

    int tab(int n, int m, string s, string t) {
        vector<vector<int>> dp(n + 1, vector<int>(m + 1, 0));

        for (int i = 0; i < n; i++) {
            dp[i][0] = i;
        }
        for (int j = 0; j < m; j++) {
            dp[0][j] = j;
        }

        for (int i = 1; i <= n; i++) {
            for (int j = 1; j <= m; j++) {
                if (s[i - 1] == t[j - 1]) {
                    dp[i][j] = 0 + dp[i - 1][j - 1];
                } else {
                    int insert = 1 + dp[i][j - 1];
                    int deletion = 1 + dp[i - 1][j];
                    int replace = 1 + dp[i - 1][j - 1];

                    dp[i][j] = min(insert, min(deletion, replace));
                }
            }
        }

        return dp[n][m];
    }

    int opt(int n, int m, string s, string t) {
        vector<int> curr(m+1,0), prev(m+1,0);

        for (int j = 0; j < m; j++) {
            prev[j] = j;
        }

        for (int i = 1; i <= n; i++) {
            curr[0] = i;
            for (int j = 1; j <= m; j++) {
                if (s[i - 1] == t[j - 1]) {
                    curr[j] = 0 + prev[j - 1];
                } else {
                    int insert = 1 + curr[j - 1];
                    int deletion = 1 + prev[j];
                    int replace = 1 + prev[j - 1];

                    curr[j] = min(insert, min(deletion, replace));
                }
            }
            prev = curr;
        }

        return prev[m];
    }

public:
    int minDistance(string word1, string word2) {
        int n = word1.size();
        int m = word2.size();

        // recur
        //  return recur(n,m,word1,word2);

        // memo
        //  vector<vector<int>> dp(n+1, vector<int>(m+1,-1));
        //  return memo(n,m,word1,word2,dp);

        // tab
        // return tab(n, m, word1, word2);

        //opt
        return opt(n, m, word1, word2);
    }
};

int main() {
    Solution sol;

    vector<pair<string, string>> tests = {
        {"horse", "ros"},
        {"intention", "execution"},
        {"kitten", "sitting"},
        {"abcdef", "azced"},
        {"", "abc"},
        {"abc", ""}
    };

    for (auto& test : tests) {
        string w1 = test.first;
        string w2 = test.second;
        cout << "word1: \"" << w1 << "\", word2: \"" << w2 << "\"\n";
        cout << "Minimum Edit Distance = " << sol.minDistance(w1, w2) << "\n";
        cout << "------------------------------------\n";
    }

    return 0;
}
