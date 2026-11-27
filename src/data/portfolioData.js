export const CONTACT_INFO = {
  name: 'Mahathi Muthukkumar',
  title: 'AI Research & Systems Engineer',
  email: 'mahathim.csbs2024@citchennai.net',
  phone: '+91 9840751242',
  phoneRaw: '9840751242',
  phoneHref: 'tel:+919840751242',
  whatsappHref: 'https://wa.me/919840751242?text=Hi%20Mahathi,%20viewed%20your%20portfolio',
  github: 'https://github.com/mahathiunique',
  linkedin: 'https://www.linkedin.com/in/mahathi-muthu-a20b2a312/',
  leetcode: 'https://leetcode.com/u/mahathi6/',
  codechef: 'https://www.codechef.com/users/minhui6',
  location: 'Chennai, India • Open to Global Relocation & Remote',
  institution: 'Chennai Institute of Technology (CIT Chennai)',
};

export const PORTFOLIO_STATS = [
  {
    id: 'leetcode',
    value: 800,
    suffix: '+',
    label: 'LeetCode Problems Solved',
    subtext: 'Knight Badge • Top 5% Globally',
    accent: '#FFA116',
    href: 'https://leetcode.com/u/mahathi6/',
    linkText: 'leetcode.com/u/mahathi6'
  },
  {
    id: 'records',
    value: 104557,
    suffix: '',
    formatNumber: true,
    label: 'ICU Patient Records',
    subtext: 'Apollo Hospitals Clinical AI',
    accent: '#00D2FF'
  },
  {
    id: 'internships',
    value: 3,
    suffix: '',
    label: 'Engineering Residencies',
    subtext: 'Apollo • Ramco • BetShoow',
    accent: '#00F5D4'
  },
  {
    id: 'odoo',
    value: 170000,
    prefix: '₹',
    formatCurrency: true,
    label: 'ODOO Combat Hackathon',
    subtext: '1st Place National Champions',
    accent: '#FFB703'
  }
];

export const PROJECTS = [
  {
    id: 'oasis',
    title: 'OASIS',
    subtitle: 'Satellite SAR Marine Hazard & Oil-Spill Intelligence',
    badge: 'Remote Sensing & Deep Learning',
    category: 'Computer Vision & Oceanography',
    description: 'An autonomous pipeline processing ESA Sentinel-1 Synthetic Aperture Radar (SAR) imagery to detect and segment marine oil slicks in sub-meter resolution, coupled with hydrodynamic drift vectors for disaster-response teams.',
    stats: [
      { label: 'Inference Speed', val: '< 3.2s / scene' },
      { label: 'Segmentation F1', val: '0.942' },
      { label: 'Spatial Resolution', val: '10m Sentinel-1' }
    ],
    accent: '#00F5D4',
    panels: [
      { 
        id: 'radar', 
        title: 'SAR Dual-Polarization (VV/VH)', 
        desc: 'Interferometric speckle filtering and surface backscatter normalization matrix.', 
        tag: 'RADAR INGESTION',
        metric: '5.4 GHz C-Band'
      },
      { 
        id: 'mask', 
        title: 'Deep U-Net Slick Segmentation', 
        desc: 'Active contour detection on low-backscatter oceanic anomalies with boundary refinement.', 
        tag: 'DEEP LEARNING',
        metric: '0.942 F1-Score'
      },
      { 
        id: 'drift', 
        title: 'Hydrodynamic Drift Vector Model', 
        desc: 'Coupled wind-stress vectors and ocean surface current trajectories for 48h spill forecasting.', 
        tag: 'HYDRODYNAMICS',
        metric: '94% Trajectory Match'
      },
      { 
        id: 'alert', 
        title: 'Autonomous Coast Guard Dispatcher', 
        desc: 'Automated geospatial threat indexing with instant maritime boundary breach alerts.', 
        tag: 'INCIDENT DISPATCH',
        metric: '< 15s Notification'
      }
    ]
  },
  {
    id: 'apollox',
    title: 'ApolloX',
    subtitle: 'Explainable Clinical AI for ICU Acute Deterioration',
    badge: 'Clinical ML & Explainability',
    category: 'Healthcare & Critical Care AI',
    description: 'Developed and validated on 1,04,557 real-world patient records from Apollo Hospitals. Predicts acute septic shock and respiratory decompensation 6 hours prior to clinical onset with clinician-grade SHAP attributions.',
    stats: [
      { label: 'Clinical Cohort', val: '1,04,557 Records' },
      { label: 'Early-Warning Window', val: '6 Hours Prior' },
      { label: 'Validation AUROC', val: '0.928' }
    ],
    accent: '#FF0055',
    panels: [
      { 
        id: 'telemetry', 
        title: 'Physiological Time-Series Ingestion', 
        desc: 'Continuous ingestion of Arterial BP, SpO2, Heart Rate, and PaO2/FiO2 bedside streams.', 
        tag: 'TELEMETRY STREAM',
        metric: '1 Hz Sampling'
      },
      { 
        id: 'shap', 
        title: 'Clinician-Facing SHAP Attribution', 
        desc: 'Transparent waterfall feature explanations indicating exact physiological risk drivers.', 
        tag: 'EXPLAINABLE AI',
        metric: 'AUROC 0.928'
      },
      { 
        id: 'trajectory', 
        title: '6-Hour Sepsis Risk Prognosis', 
        desc: 'Temporal recurrent transformer modeling progressive organ dysfunction ahead of onset.', 
        tag: 'PROGNOSTIC MODEL',
        metric: '6h Lead Time'
      },
      { 
        id: 'bedside', 
        title: 'Zero-Cognitive Bedside Priority HUD', 
        desc: 'Intuitive risk index prioritized by acuity to prevent hospital alert fatigue.', 
        tag: 'CLINICAL INTERFACE',
        metric: '98.4% Clinician Clarity'
      }
    ]
  },
  {
    id: 'campus',
    title: 'Smart Campus Connect',
    subtitle: 'Distributed IoT Edge Mesh & Facility Intelligence',
    badge: 'Distributed Systems & IoT',
    category: 'Edge Computing & Automation',
    description: 'An enterprise IoT mesh network orchestrating 240+ ESP32 edge nodes across campus infrastructure, streaming real-time sensor telemetry, HVAC demand-response, and automated occupancy balancing.',
    stats: [
      { label: 'Active Edge Nodes', val: '240+ Deployed' },
      { label: 'Cluster Latency', val: '< 18ms p99' },
      { label: 'Energy Optimization', val: '31.4% Saved' }
    ],
    accent: '#7928CA',
    panels: [
      { 
        id: 'mesh', 
        title: 'Self-Healing ESP32 Mesh Topology', 
        desc: 'Multi-hop wireless mesh network dynamically rerouting around hardware node dropouts.', 
        tag: 'HARDWARE ARCHITECTURE',
        metric: '240+ Nodes'
      },
      { 
        id: 'stream', 
        title: 'High-Throughput Kafka Event Broker', 
        desc: 'Sub-millisecond event streaming queue processing over 5,000 telemetry packets/sec.', 
        tag: 'DATA STREAMING',
        metric: '< 18ms Latency'
      },
      { 
        id: 'grid', 
        title: 'PID-Driven Smart Grid Balancer', 
        desc: 'Closed-loop automated climate control and lighting shedding based on live footfall density.', 
        tag: 'AUTOMATION',
        metric: '31.4% Power Cut'
      },
      { 
        id: 'monitor', 
        title: 'Real-time Health Observability', 
        desc: 'Central telemetry dashboard tracking node battery life, RF signal RSSI, and packet loss.', 
        tag: 'SYSTEM TELEMETRY',
        metric: '99.98% Uptime'
      }
    ]
  }
];

export const EXPERIENCES = [
  {
    id: '01',
    company: 'Apollo Hospitals',
    role: 'AI Research & Engineering Intern',
    period: 'Clinical Informatics & Healthcare AI Division',
    highlight: 'Analyzed 1,04,557 ICU clinical telemetry records',
    bullets: [
      'Engineered an end-to-end multivariate time-series pipeline ingesting continuous bedside telemetry across ICU departments.',
      'Trained explainable temporal transformer and gradient boosting architectures for acute septic shock onset prediction.',
      'Achieved a verified 0.928 AUROC, providing intensivists with SHAP waterfall visualizations to explain risk factors.'
    ],
    tags: ['PyTorch', 'Explainable AI (SHAP)', 'Clinical ML', 'Time-Series Analysis', 'FastAPI'],
    accent: '#FF0055'
  },
  {
    id: '02',
    company: 'Ramco Cements',
    role: 'Computer Vision & Edge Systems Intern',
    period: 'Industrial AI & Automation Laboratory',
    highlight: 'High-speed edge manufacturing defect classification',
    bullets: [
      'Deployed TensorRT-quantized YOLOv8 models onto NVIDIA Jetson Orin edge devices over active conveyor lines.',
      'Cut packaging tear and seal defect escape rates by 42% under severe dust conditions and high conveyor speeds.',
      'Engineered a fault-tolerant edge inference daemon maintaining sustained sub-25ms end-to-end processing.'
    ],
    tags: ['TensorRT', 'YOLOv8', 'Edge AI', 'NVIDIA Jetson', 'C++ / OpenCV'],
    accent: '#00F5D4'
  },
  {
    id: '03',
    company: 'BetShoow',
    role: 'Full Stack & Distributed Systems Intern',
    period: 'Core Infrastructure & Realtime Team',
    highlight: 'High-concurrency microservices & event-driven platform',
    bullets: [
      'Architected distributed WebSockets infrastructure supporting over 40,000 concurrent state updates with zero drops.',
      'Optimized PostgreSQL query planning, Redis cluster caching, and connection pooling for sub-10ms response times.',
      'Designed automated CI/CD canary deployment workflows with end-to-end Prometheus and Grafana telemetry.'
    ],
    tags: ['React', 'TypeScript', 'Node.js / Fastify', 'Redis', 'Docker / Kubernetes'],
    accent: '#00D2FF'
  }
];

export const SKILLS = [
  { name: 'Python', category: 'ML & Systems' },
  { name: 'PyTorch', category: 'ML & Systems' },
  { name: 'TypeScript', category: 'Frontend & Architecture' },
  { name: 'React 18 / Next.js', category: 'Frontend & Architecture' },
  { name: 'Three.js / WebGL', category: '3D & Graphics' },
  { name: 'GLSL Shaders', category: '3D & Graphics' },
  { name: 'C++', category: 'Performance & Edge' },
  { name: 'TensorRT / OpenCV', category: 'ML & Systems' },
  { name: 'Docker & Kubernetes', category: 'Cloud & DevOps' },
  { name: 'FastAPI / Node.js', category: 'Backend' },
  { name: 'PostgreSQL & Redis', category: 'Data & Storage' },
  { name: 'TailwindCSS', category: 'Frontend & Architecture' }
];

export const ACHIEVEMENTS = [
  {
    title: '800+ LeetCode Solved',
    subtitle: 'Knight Badge (Top 5% Worldwide)',
    desc: 'Demonstrated deep proficiency in dynamic programming, advanced graph algorithms, segment trees, and time-critical computational complexity.',
    href: 'https://leetcode.com/u/mahathi6/',
    linkText: 'leetcode.com/u/mahathi6',
    accent: '#FFA116'
  },
  {
    title: 'CodeChef Competitor',
    subtitle: 'Handle: @minhui6',
    desc: 'Active competitive coder solving hard algorithmic problems under timed global contests using high-performance C++.',
    href: 'https://www.codechef.com/users/minhui6',
    linkText: 'codechef.com/users/minhui6',
    accent: '#D18B47'
  },
  {
    title: '₹1,70,000 ODOO Combat Win',
    subtitle: 'National Hackathon Champions (1st Place)',
    desc: 'Led a multidisciplinary engineering team to champion an end-to-end enterprise logistics optimization platform with live graph vehicle routing algorithms.',
    accent: '#FFB703'
  }
];
