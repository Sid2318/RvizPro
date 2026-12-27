// Complexity = O(4 alpha)
// inverse Ackermann function

// To handle both rows and columns in the same DSU, we treat:
// Row x → node x
// Column y → node y + n + 1 (to avoid collision with row indices)
// So DSU size = 2*n + 1 → covers all possible rows and columns.
// This is a trick to handle 2D coordinates in 1D DSU

//USed in Dynamic Graph

#include<bits/stdc++.h>
using namespace std;

class DisJointSet{
public:
    vector<int> parent, size, rank;

    DisJointSet(int n){
        rank.resize(n+1,0);
        size.resize(n+1,1);
        parent.resize(n+1);

        //keep all parents as same
        for(int i=0;i<=n;i++){
            parent[i] = i;
        }
    }

    int findParent(int node){
        if(node == parent[node]){
            return node;
        }
        //Path Compression
        return parent[node] = findParent(parent[node]);
    }

    void unionByRank(int u,int v){
        int pu = findParent(u);
        int pv = findParent(v);

        if(pu == pv){
            return;
        }

        if(rank[pu] > rank[pv]){
            parent[pv] = pu;
        }
        else if(rank[pu] < rank[pv]){
            parent[pu] = pv;
        }
        else{
            parent[pv] = pu;
            rank[pu]++;
        }
    }

    void unionBySize(int u,int v){
        int pu = findParent(u);
        int pv = findParent(v);

        if(pu == pv){
            return;
        }

        if(size[pu] < size[pv]){
            parent[pu] = pv;
            size[pv] += size[pu];
        }
        else{
            parent[pv] = pu;
            size[pu] += size[pv];
        }
    }
};

int main() {
    DisJointSet ds(7);

    // Example using Union by Rank
    cout << "Using Union by Rank:" << endl;
    ds.unionByRank(1, 2);
    ds.unionByRank(2, 3);
    ds.unionByRank(4, 5);
    ds.unionByRank(6, 7);
    ds.unionByRank(5, 6);

    if (ds.findParent(3) == ds.findParent(7))
        cout << "Same" << endl;
    else
        cout << "Not Same" << endl;

    ds.unionByRank(3, 7);

    if (ds.findParent(3) == ds.findParent(7))
        cout << "Same" << endl;
    else
        cout << "Not Same" << endl;

    // Example using Union by Size
    cout << "\nUsing Union by Size:" << endl;
    DisJointSet ds2(7);
    ds2.unionBySize(1, 2);
    ds2.unionBySize(2, 3);
    ds2.unionBySize(4, 5);
    ds2.unionBySize(6, 7);
    ds2.unionBySize(5, 6);

    if (ds2.findParent(3) == ds2.findParent(7))
        cout << "Same" << endl;
    else
        cout << "Not Same" << endl;

    ds2.unionBySize(3, 7);

    if (ds2.findParent(3) == ds2.findParent(7))
        cout << "Same" << endl;
    else
        cout << "Not Same" << endl;

    return 0;
}
