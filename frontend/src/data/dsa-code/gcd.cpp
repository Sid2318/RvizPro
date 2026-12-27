#include <bits/stdc++.h>
using namespace std;

// ⏱ Complexity
// Time: O(log min(a, b))
// Space: O(1)

int gcd(int a, int b) {
    while (b != 0) {
        int rem = a % b;
        a = b;
        b = rem;
    }
    cout<<"GCD = "<<a<<endl;
    return a;
}

int main() {
    int a = 12, b = 18;
    long long lcm = (1LL * a / gcd(a, b)) * b;
    cout << "LCM: " << lcm;
}
