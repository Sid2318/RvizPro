#include <iostream>
#include <queue>
using namespace std;

int main() {
    // Max Heap (default)
    priority_queue<int> maxHeap;
    maxHeap.push(5);
    maxHeap.push(10);
    maxHeap.push(1);
    cout << "Max Heap top: " << maxHeap.top() << endl; // 10

    // Min Heap
    priority_queue<int, vector<int>, greater<int>> minHeap;
    minHeap.push(5);
    minHeap.push(10);
    minHeap.push(1);
    cout << "Min Heap top: " << minHeap.top() << endl; // 1

    return 0;
}
