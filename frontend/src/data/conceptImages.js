// Real diagrams (from Wikimedia Commons) for cheat-sheet concepts, keyed by
// subject id → concept key (the exact cheat item name). GenericMindMap shows the
// image (badge 🖼️) when present, and falls back to the ASCII CONCEPT_DIAGRAMS
// (badge 📊) otherwise. Files live in /public/concept-img/ and are served from
// the site root, so `src` starts with "/concept-img/".
//
// Each entry: { src, alt, credit, source, license, licenseUrl }
//   src         – path under /public
//   alt         – accessible description
//   credit      – author / attribution shown in the caption
//   source      – link to the Wikimedia Commons file page
//   license     – short license name (shown, links to licenseUrl)

const WM = 'https://commons.wikimedia.org/wiki/File:';
const CC_BY_SA_4 = 'https://creativecommons.org/licenses/by-sa/4.0/';
const CC_BY_SA_3 = 'https://creativecommons.org/licenses/by-sa/3.0/';

export const CONCEPT_IMAGES = {
  /* ─────────────────────────── Operating Systems ─────────────────────────── */
  os: {
    'Process states': {
      src: '/concept-img/cimg-process-states-svg.png',
      alt: 'Process state transition diagram (new, ready, running, waiting, terminated)',
      credit: 'Wikimedia Commons',
      source: `${WM}Process_states.svg`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
    'Round robin': {
      src: '/concept-img/cimg-round-robin-png.png',
      alt: 'Round-robin CPU scheduling Gantt chart',
      credit: 'Wikimedia Commons',
      source: `${WM}Round_Robin.png`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Paging': {
      src: '/concept-img/cimg-paging-svg.png',
      alt: 'Virtual-to-physical address translation via a page table',
      credit: 'Wikimedia Commons',
      source: `${WM}Paging.svg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Dining philosophers': {
      src: '/concept-img/cimg-dining-philosophers-diagram-jpg.jpg',
      alt: 'Dining philosophers problem: philosophers and shared forks around a table',
      credit: 'Wikimedia Commons',
      source: `${WM}Dining_philosophers_diagram.jpg`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
  },

  /* ─────────────────────────── Computer Networks ─────────────────────────── */
  cn: {
    'TCP/IP layers': {
      src: '/concept-img/cimg-ip-stack-connections-svg.png',
      alt: 'Internet protocol (TCP/IP) layer stack and how layers connect',
      credit: 'Wikimedia Commons',
      source: `${WM}IP_stack_connections.svg`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
    'Handshake': {
      src: '/concept-img/cimg-tcp-handshake-svg.png',
      alt: 'TCP three-way handshake (SYN, SYN-ACK, ACK)',
      credit: 'Wikimedia Commons',
      source: `${WM}Tcp-handshake.svg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Teardown': {
      src: '/concept-img/cimg-tcp-close-svg.png',
      alt: 'TCP connection teardown (four-way close with FIN/ACK)',
      credit: 'Wikimedia Commons',
      source: `${WM}Tcp_close.svg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Slow start / CA': {
      src: '/concept-img/cimg-tcp-slow-start-and-congestion-avoidance-svg.png',
      alt: 'TCP slow start and congestion avoidance (cwnd vs time)',
      credit: 'Wikimedia Commons',
      source: `${WM}TCP_Slow-Start_and_Congestion_Avoidance.svg`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
  },

  /* ──────────────────────────────── DBMS ──────────────────────────────── */
  dbms: {
    'B+ tree': {
      src: '/concept-img/cimg-bplustree-png.png',
      alt: 'B+ tree with keys in internal nodes and all data in linked leaves',
      credit: 'Wikimedia Commons',
      source: `${WM}Bplustree.png`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
    'B-tree': {
      src: '/concept-img/cimg-b-tree-svg.png',
      alt: 'B-tree structure with keys and data stored in every node',
      credit: 'Wikimedia Commons',
      source: `${WM}B-tree.svg`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
    'Joins': {
      src: '/concept-img/cimg-sql-joins-svg.png',
      alt: 'SQL joins shown as Venn diagrams (inner, left, right, full)',
      credit: 'Wikimedia Commons',
      source: `${WM}SQL_Joins.svg`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
    'CAP': {
      src: '/concept-img/cimg-cap-theorem-venn-diagram-png.png',
      alt: 'CAP theorem Venn diagram (consistency, availability, partition tolerance)',
      credit: 'Wikimedia Commons',
      source: `${WM}CAP_Theorem_Venn_Diagram.png`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
  },

  /* ──────────────────────────────── OOP ──────────────────────────────── */
  oop: {
    'Inheritance': {
      src: '/concept-img/cimg-uml-classes-en-svg.png',
      alt: 'UML class diagram showing inheritance and class relationships',
      credit: 'Wikimedia Commons',
      source: `${WM}Uml_classes_en.svg`,
      license: 'CC BY-SA 3.0', licenseUrl: CC_BY_SA_3,
    },
    'Observer': {
      src: '/concept-img/cimg-w3sdesign-observer-design-pattern-uml-jpg.jpg',
      alt: 'Observer design pattern UML diagram',
      credit: 'W3sDesign',
      source: `${WM}W3sDesign_Observer_Design_Pattern_UML.jpg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Strategy': {
      src: '/concept-img/cimg-w3sdesign-strategy-design-pattern-uml-jpg.jpg',
      alt: 'Strategy design pattern UML diagram',
      credit: 'W3sDesign',
      source: `${WM}W3sDesign_Strategy_Design_Pattern_UML.jpg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Factory Method': {
      src: '/concept-img/cimg-w3sdesign-factory-method-design-pattern-uml-jpg.jpg',
      alt: 'Factory Method design pattern UML diagram',
      credit: 'W3sDesign',
      source: `${WM}W3sDesign_Factory_Method_Design_Pattern_UML.jpg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Decorator': {
      src: '/concept-img/cimg-w3sdesign-decorator-design-pattern-uml-jpg.jpg',
      alt: 'Decorator design pattern UML diagram',
      credit: 'W3sDesign',
      source: `${WM}W3sDesign_Decorator_Design_Pattern_UML.jpg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Adapter': {
      src: '/concept-img/cimg-w3sdesign-adapter-design-pattern-uml-jpg.jpg',
      alt: 'Adapter design pattern UML diagram',
      credit: 'W3sDesign',
      source: `${WM}W3sDesign_Adapter_Design_Pattern_UML.jpg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
    'Proxy': {
      src: '/concept-img/cimg-w3sdesign-proxy-design-pattern-uml-jpg.jpg',
      alt: 'Proxy design pattern UML diagram',
      credit: 'W3sDesign',
      source: `${WM}W3sDesign_Proxy_Design_Pattern_UML.jpg`,
      license: 'CC BY-SA 4.0', licenseUrl: CC_BY_SA_4,
    },
  },
};
