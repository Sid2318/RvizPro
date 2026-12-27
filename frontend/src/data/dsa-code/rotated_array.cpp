#include <bits/stdc++.h>
using namespace std;

class Solution {
public:
    int search(vector<int>& nums, int target) {
        int n = nums.size();
        int s = 0;
        int e = n - 1;

        while (e >= s) {
            int mid = s + (e - s) / 2;
            if (nums[mid] == target) {
                return mid;
            }

            // left half is sorted
            if (nums[mid] >= nums[s]) {
                if (nums[s] <= target && target < nums[mid]) {
                    e = mid - 1;
                } else {
                    s = mid + 1;
                }
            } 
            else { // right half is sorted
                if (nums[mid] < target && target <= nums[e]) {
                    s = mid + 1;
                } else {
                    e = mid - 1;
                }
            }
        }
        return -1;
    }
};

int main() {
    Solution obj;
    
    // Example Input:
    vector<int> nums = {4,5,6,7,0,1,2};
    int target = 0;

    int result = obj.search(nums, target);

    cout << "Index of target = " << result << endl;

    return 0;
}
