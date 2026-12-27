// Only in directed Acyclic graph (DAG)

// Step 1 : insert all nodes with degres 0
// step 2: take them out of q and remove entity of adj nodes

#include <iostream>
#include <vector>
#include <queue>
using namespace std;

vector<int> topoSortKahn(int V, vector<vector<int>>& adj) {
    vector<int> indegree(V, 0);
    //find the degree
    for (int u = 0; u < V; u++) {
        for (int v : adj[u]) {
            indegree[v]++;
        }
    }

    queue<int> q;
    // add zero degree in queue
    for (int i = 0; i < V; i++) {
        if (indegree[i] == 0)
            q.push(i);
    }

    vector<int> topo;
    while (!q.empty()) {
        int node = q.front();
        q.pop();
        topo.push_back(node);

        //Remove the connections of queue elements and decrease indegree
        for (int neighbor : adj[node]) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0)
                q.push(neighbor);
        }
    }

    return topo;
}

int main() {
    int V = 6; //number of nodes
    vector<vector<int>> adj(V);

    // Example DAG:
    adj[5].push_back(2);
    adj[5].push_back(0);
    adj[4].push_back(0);
    adj[4].push_back(1);
    adj[2].push_back(3);
    adj[3].push_back(1);

    vector<int> result = topoSortKahn(V, adj);

    cout << "Topological Sort (Kahn's Algorithm): ";
    for (int node : result) {
        cout << node << " ";
    }
    cout << endl;

    return 0;
}
