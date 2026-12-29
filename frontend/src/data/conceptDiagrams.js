// ASCII "depictions" for cheat-sheet concepts, keyed by subject id → concept key
// (the exact cheat item name). GenericMindMap attaches the matching diagram to the
// modal (shown as "📊 Depiction"). Concepts without an entry show text only.

export const CONCEPT_DIAGRAMS = {
  /* ─────────────────────────── Operating Systems ─────────────────────────── */
  os: {
    'Process states':
`      admitted         dispatch            exit
 NEW ─────────▶ READY ──────────▶ RUNNING ───────▶ TERMINATED
                  ▲                  │
       I/O done   │                  │ I/O or event wait
                  └──── WAITING ◀────┘
                         (blocked)`,
    'fork()':
`         parent (pid=100)
         call fork()
        /            \\
  returns child    returns 0
  pid (101)        (in child)
     │                │
  parent 100       child 101   ← two processes, same code`,
    'Round robin':
`quantum = 2    ready queue is circular (FIFO)
P1 P2 P3 P1 P2 P3 ...
Gantt:
| P1 | P2 | P3 | P1 | P2 | P3 |
0    2    4    6    8   10   12
→ fair, responsive; context-switch overhead if q too small`,
    'SJF / SRTF':
`pick shortest next burst (SRTF = preemptive)
burst:  P1=7  P2=4  P3=1  P4=4
Gantt (SJF):
| P3 | P2 | P4 | P1 |
0    1    5    9   16
→ minimum average waiting time (can starve long jobs)`,
    'Paging':
`logical addr = [ page # | offset ]
                   │
                   ▼  page table
             ┌───────────────┐
    page 2 ─▶│ 2 → frame 5   │─▶ physical = [ frame 5 | offset ]
             └───────────────┘
RAM frames: [ 0 ][ 1 ][..][ 5:page2 ][..]`,
    'Semaphore':
`wait(S):  S--;  if S<0  → block & enqueue
signal(S): S++;  if S<=0 → wake one waiter

counting S = #available resources
binary   S ∈ {0,1} = mutex (lock/unlock)`,
    'Producer-consumer':
`producer ──put──▶ [ _ | x | x | _ | _ ] ──get──▶ consumer
                   bounded buffer (size N)
empty(N)  full(0)  mutex(1)
produce: wait(empty); wait(mutex); …; signal(mutex); signal(full)
consume: wait(full);  wait(mutex); …; signal(mutex); signal(empty)`,
    'Dining philosophers':
`        P0
     🍴      🍴
   P4          P1
     🍴      🍴
   P3 ── 🍴 ── P2
each needs LEFT + RIGHT fork → deadlock if all grab left.
fix: pick lower-numbered fork first, or allow ≤ N-1 to sit.`,
    'RAG':
`Resource-Allocation Graph
  P1 ──request──▶ R1 ──assigned──▶ P2
  ▲                                 │
  └──────── assigned ◀── R2 ◀───────┘   request
a cycle (with single-instance resources) ⇒ deadlock`,
    'Coffman':
`Deadlock needs ALL four at once:
 ┌───────────────┐ ┌────────────────┐
 │ Mutual exclusion│ │ Hold and wait  │
 ├───────────────┤ ├────────────────┤
 │ No preemption │ │ Circular wait  │
 └───────────────┘ └────────────────┘
break any one ⇒ no deadlock`,
    'Disk scheduling':
`SSTF/SCAN over cylinders (head at 53):
 0 ──14─ 37 ─53► 65 67 98 122 124 183
SCAN ("elevator"): sweep one way servicing, then reverse.
→ minimizes total head movement vs FCFS.`,
    'Thrashing':
`CPU
util │      ╱▔▔▔╲        ← too many processes:
     │    ╱      ╲          all paging, little work
     │  ╱         ╲____
     └───────────────────▶ degree of multiprogramming
        thrashing starts after the peak`,
  },

  /* ─────────────────────────── Computer Networks ─────────────────────────── */
  cn: {
    'TCP/IP layers':
`┌───────────────┐  data unit
│ Application    │  message      HTTP DNS TLS
│ Transport      │  segment      TCP / UDP
│ Network        │  packet       IP, ICMP
│ Link           │  frame        Ethernet, ARP
│ Physical       │  bits         cables, radio
└───────────────┘  (encapsulate going down)`,
    'Handshake':
`Client                         Server
  │ ── SYN  seq=x ───────────▶ │
  │ ◀── SYN-ACK seq=y ack=x+1 ─│
  │ ── ACK  ack=y+1 ─────────▶ │
  │        connection open     │
3-way handshake establishes seq numbers both ways`,
    'Teardown':
`Client                         Server
  │ ── FIN ──────────────────▶ │
  │ ◀── ACK ───────────────────│
  │ ◀── FIN ───────────────────│
  │ ── ACK ──────────────────▶ │
  (TIME_WAIT 2·MSL)  4-way close`,
    'Slow start / CA':
`cwnd
 │          ╱ congestion avoidance (+1/RTT, linear)
 │        ╱
 │ ssthresh┄┄┄┄┄┄┄
 │     ╱ slow start (×2/RTT, exponential)
 │   ╱
 └──────────────────────▶ time
 loss → ssthresh = cwnd/2, restart`,
    'Transmission delay':
`transmission = packet bits / link rate (time to push onto wire)
propagation  = distance / speed    (time to travel)

sender [■■■■]──────────────────────▶ receiver
       └push┘└────── propagate ──────┘`,
    'GBN / SR window':
`sender window (size N), sliding:
 sent+acked | sent,unacked | usable | can't send
 [ 0 1 2 ] [ 3 4 5 ] [ 6 7 ] [ 8 ...
 ▲base            ▲nextseq
GBN: cumulative ACK, retransmit from base.
SR : individual ACK, buffer out-of-order.`,
    'DNS':
`host ──▶ resolver ──▶ root ──▶ .com TLD ──▶ authoritative
  ◀──────── IP ◀──────────────────────────── (ns.example.com)
recursive query from client; iterative between servers; cached by TTL`,
    'CSMA/CD min frame':
`listen → if idle send → while sending, detect collision
 |◀──────── frame ────────▶|
 need Tframe ≥ 2·Tprop so sender still sending when collision returns
 → min frame size = 2·prop·bandwidth`,
    'Pure / slotted ALOHA':
`Pure ALOHA   : send anytime      → max ~18% efficiency
Slotted ALOHA: send at slot start → max ~37% efficiency
 time ─|slot|slot|slot|slot|─  collisions only within a slot`,
  },

  /* ──────────────────────────────── DBMS ──────────────────────────────── */
  dbms: {
    'B+ tree':
`          [ 13 | 30 ]            ← internal (keys only)
         /    |      \\
   [1 4 9][13 22][30 41 55]       ← leaves hold all data
      └────▶└────▶└────▶          leaves linked → range scans
balanced, height O(log n); all values live in leaves`,
    'B-tree':
`          [ 13 | 30 ]      keys + data in every node
         /    |     \\
   [1 9] [15 22] [41 55]
no linked leaves; a key appears once in the tree`,
    'States':
`            ┌──────────┐ commit  ┌───────────┐
 active ───▶│ partially │────────▶│ committed │
   │        │ committed │         └───────────┘
   │ fail   └────┬─────┘
   ▼             ▼ fail
 failed ◀────────┘ ──▶ aborted (rollback)`,
    '2PL':
`locks
 held │      ▁▁▁▁▁▁       two-phase:
      │    ▁▁      ▔▔▁▁     growing (acquire only)
      │  ▁▁           ▔▔▁▁  then shrinking (release only)
      └──────────────────▶ time
 guarantees conflict-serializability`,
    'ACID':
`A tomicity   — all or nothing
C onsistency — valid state → valid state
I solation   — concurrent = some serial order
D urability  — committed survives crash`,
    'Joins':
`A ⋈ B  (inner)     LEFT JOIN        FULL JOIN
  ( A ∩ B )        A + (A∩B)        A ∪ B
   ┌──┬──┐          ███┬──┐          ███┬███
   │  │██│          │██│  │          │██│██│
   └──┴──┘          ███┴──┘          ███┴███`,
    'CAP':
`         Consistency
            ╱╲
           ╱  ╲   pick 2 under a partition:
          ╱ CA ╲  CP = consistent, may reject
         ╱──────╲ AP = available, may be stale
 Availability──Partition tolerance`,
    'Normal form ladder':
`1NF  atomic values, no repeating groups
 ▼  remove partial dependency
2NF  non-key fully depends on whole key
 ▼  remove transitive dependency
3NF  non-key depends only on the key
 ▼  every determinant is a candidate key
BCNF  strongest common form`,
    'WAL':
`Write-Ahead Logging: log record hits disk BEFORE data page
 [ log: T1 wrote X old=5 new=9 ] ──fsync──▶ 💾
 then flush data page later.
 redo committed, undo uncommitted on recovery.`,
  },

  /* ──────────────────────────────── OOP ──────────────────────────────── */
  oop: {
    'Inheritance':
`      ┌──────────┐
      │  Animal  │     "is-a"
      │ + eat()  │
      └────△─────┘
       ┌───┴────┐        △ = extends (generalization)
 ┌─────┴───┐ ┌──┴──────┐
 │  Dog    │ │  Cat    │
 │ +bark() │ │ +meow() │
 └─────────┘ └─────────┘`,
    'Polymorphism':
`ref of base type → object of derived type
 Animal a = new Dog();
 a.speak();  ──▶ dispatched at runtime to Dog.speak()
 same call, different behavior (dynamic dispatch / vtable)`,
    'Encapsulation':
`┌──────────── BankAccount ───────────┐
│  - balance   (private, hidden)      │
│  + deposit(x)  + withdraw(x)        │  ← public API
│  + getBalance()                     │
└─────────────────────────────────────┘
data hidden behind methods that guard invariants`,
    'Abstraction':
`     «interface» Shape
       + area()
          △
    ┌─────┴─────┐          expose WHAT, hide HOW
 Circle       Rectangle
 area()=πr²   area()=w·h`,
    'Association':
`Teacher ───────── Student      "uses-a" / knows
plain line: both live independently`,
    'Aggregation':
`Team ◇───────── Player         "has-a" (weak)
hollow diamond: players exist without the team`,
    'Composition':
`House ◆───────── Room          "part-of" (strong)
filled diamond: rooms die with the house`,
    'Observer':
`   ┌──────────┐  notify()   ┌────────────┐
   │ Subject  │────────────▶│ Observer A │
   │ +attach()│────────────▶│ Observer B │
   └──────────┘   on change  └────────────┘
subject's state change pushes updates to all subscribers`,
    'Strategy':
`      ┌────────────┐      «interface» Strategy
      │  Context   │──────▶   + execute()
      └────────────┘             △
                           ┌─────┴─────┐
                        QuickSort   BubbleSort
swap the algorithm at runtime without touching Context`,
    'Singleton':
`┌──────── Singleton ────────┐
│ - instance : Singleton    │  (static, the only one)
│ - Singleton()  (private)  │
│ + getInstance() ──────────┼─▶ returns the one instance
└───────────────────────────┘`,
    'Factory Method':
`Creator.create() ──▶ returns Product (interface)
          △                    △
   ┌──────┴──────┐      ┌──────┴──────┐
 PizzaCreator      ConcretePizza
subclass decides which concrete object to build`,
    'Decorator':
`Coffee ──wrap──▶ Milk(Coffee) ──wrap──▶ Sugar(Milk(Coffee))
each decorator adds behavior & forwards to the inner object
cost() = base + milk + sugar   (add responsibilities at runtime)`,
    'Adapter':
`client ──expects──▶ «Target» request()
                        △
                   ┌────┴────┐  translates
                   │ Adapter │──────────▶ Adaptee.specificRequest()
                   └─────────┘
make an incompatible interface usable`,
    'Proxy':
`client ──▶ │ Proxy │ ──▶ │ RealSubject │
            (same interface)
adds access control / lazy load / caching before the real call`,
  },
};
