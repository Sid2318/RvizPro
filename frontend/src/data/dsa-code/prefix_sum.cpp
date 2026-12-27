#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int subarraySum(vector<int>& nums, int k) {
        int prefixSum = 0;          // Keeps track of the running sum (prefix sum)
        int cnt = 0;                // Final count of subarrays whose sum = k
        unordered_map<int,int> mpp; // Stores prefixSum and its frequency

        mpp[0] = 1; // Important: One way to have sum = k is when prefixSum itself == k

        for(int i = 0; i < nums.size(); i++) {
            prefixSum += nums[i];       // Update running sum with current element

            int remove = prefixSum - k; // Check if there is a previous prefixSum 
                                        // such that currentSum - previousSum = k

            // If such prefix exists, add its frequency to count
            cnt += mpp[remove];

            // Store/update current prefixSum in the map
            mpp[prefixSum]++;
        }

        return cnt; // Return total number of subarrays with sum = k
    }
};

int main() {
    Solution sol;

    // Example input
    vector<int> nums = {1, 2, 3, -1, 1, 2}; 
    int k = 3;

    cout << "Number of subarrays with sum " << k << " = " 
         << sol.subarraySum(nums, k) << endl;

    return 0;
}
