#include <bits/stdc++.h>
using namespace std;

class Solution {
private:
    int recur(int i, int prev, int n, vector<int>& nums) {
        if (i == n) {
            return 0;
        }

        int take = 0;
        int notTake;

        if (prev == -1 || nums[i] > nums[prev]) {
            take = 1 + recur(i + 1, i, n, nums); // take
        }
        notTake = recur(i + 1, prev, n, nums); // not take

        return max(take, notTake);
    }

    int memo(int i, int prev, int n, vector<int>& nums,
             vector<vector<int>>& dp) {
        if (i == n) {
            return 0;
        }

        if (dp[i][prev + 1] != -1) {
            return dp[i][prev + 1];
        }

        int take = 0;
        int notTake;

        if (prev == -1 || nums[i] > nums[prev]) {
            take = 1 + recur(i + 1, i, n, nums); // take
        }
        notTake = recur(i + 1, prev, n, nums); // not take

        return dp[i][prev + 1] = max(take, notTake);
    }

    //prev shifted by 1 to avoid -1 index

    int tab(int n, vector<int>& nums) {
        vector<vector<int>> dp(n + 1, vector<int>(n + 1, 0));

        for (int i = n - 1; i >= 0; i--) {
            for (int prev = i - 1; prev >= -1; prev--) {
                int take = 0;
                int notTake;

                if (prev == -1 || nums[i] > nums[prev]) {
                    take = 1 + dp[i+1][i+1]; // take
                }
                notTake = dp[i+1][prev+1]; // not take

                dp[i][prev+1] = max(take,notTake);
            }
        }

        return dp[0][0];
    }

    int opt(int n, vector<int>& nums) {
        vector<int> after(n + 1, 0);
        vector<int> curr(n + 1, 0);

        for (int i = n - 1; i >= 0; i--) {
            for (int prev = i - 1; prev >= -1; prev--) {
                int take = 0;
                int notTake;

                if (prev == -1 || nums[i] > nums[prev]) {
                    take = 1 + after[i+1]; // take
                }
                notTake = after[prev+1]; // not take

                curr[prev+1] = max(take,notTake);
            }
            after = curr;
        }

        return curr[0];
    }

    void print(int n,vector<int>& nums){
        vector<int> dp(n,1), hash(n);
        int maxi=1;
        int lastIndex=0;
        for(int i=0;i<n;i++){
            hash[i]=i;
            for(int prev =0;prev<i;prev++){
                if(nums[i]>nums[prev] && 1+dp[prev]>dp[i]){
                    dp[i]=1+dp[prev];
                    hash[i]=prev;
                }
            }
            if(dp[i]>maxi){
                maxi=dp[i];
                lastIndex=i;
            }
        }

        cout<<"Length of Longest Increasing Subsequence = "<<maxi<<endl;

        int lis[maxi];
        lis[0]=nums[lastIndex];
        int index=1;
        while (hash[lastIndex] != lastIndex)
        {
            lis[index++]=nums[hash[lastIndex]];
            lastIndex=hash[lastIndex];
        }
        reverse(lis,lis+maxi);
        for(int i=0;i<maxi;i++){
            cout<<lis[i]<<" ";
        }
        cout<<endl;
    }

    //lis using binary search
    int lisBinarySearch(int n, vector<int>& nums) {
        vector<int> temp;
        temp.push_back(nums[0]);

        for(int i=1;i<n;i++){
            if(nums[i]>temp.back()){
                temp.push_back(nums[i]);
            }
            else{
                int ind=lower_bound(temp.begin(),temp.end(),nums[i])-temp.begin();
                temp[ind]=nums[i];
            }
        }

        return temp.size();
    }

public:
    int lengthOfLIS(vector<int>& nums) {
        int n = nums.size();

        print(n,nums);

        // recur
        //  return recur(0,-1,n,nums);

        // memo
        //  vector<vector<int>> dp(n, vector<int>(n+1, -1));
        //  return memo(0,-1,n,nums,dp);

        // tab
        // return tab(n, nums);

        //opt
        return opt(n,nums);
    }
};

int main() {
    Solution sol;

    // 🔹 Ready-made input
    vector<int> nums = {10, 9, 2, 5, 3, 7, 101, 18};

    cout << "Input array: ";
    for (int x : nums) cout << x << " ";
    cout << endl;

    int ans = sol.lengthOfLIS(nums);
    cout << "Length of Longest Increasing Subsequence = " << ans << endl;

    return 0;
}