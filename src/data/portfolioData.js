export const PORTFOLIO_STATS = [
  {
    id: 'leetcode',
    value: 800,
    suffix: '+',
    label: 'LeetCode Problems',
    subtext: 'Top 5% Global / Knight Rank',
    accent: '#FF6B35'
  },
  {
    id: 'records',
    value: 104557,
    suffix: '',
    formatNumber: true,
    label: 'ICU Records Analyzed',
    subtext: 'Apollo Hospitals Clinical AI',
    accent: '#00D2FF'
  },
  {
    id: 'internships',
    value: 3,
    suffix: '',
    label: 'Core Internships',
    subtext: 'Apollo • Ramco • BetShoow',
    accent: '#00F5D4'
  },
  {
    id: 'odoo',
    value: 170000,
    prefix: '₹',
    formatCurrency: true,
    label: 'ODOO Win Prize',
    subtext: 'National Hackathon Champions',
    accent: '#FFB703'
  }
];

export const PROJECTS = [
  {
    id: 'oasis',
    title: 'OASIS',
    subtitle: 'Satellite SAR Oil-Spill Detection & Marine Hazard Tracking',
    badge: 'Remote Sensing & Deep Learning',
    description: 'Autonomous synthetic aperture radar (SAR) telemetry pipeline segmenting oil slicks and ocean pollution trails in sub-meter resolution with live oceanographic drift prediction.',
    stats: [
      { label: 'Detection Speed', val: '< 3.2s / scene' },
      { label: 'F1 Score', val: '0.942' },
      { label: 'Resolution', val: '10m Sentinel-1' }
    ],
    accent: '#00F5D4',
    panels: [
      { id: 'radar', title: 'SAR Polarization (VV/VH)', desc: 'Interferometric speckle filtering & backscatter matrix', tag: 'INPUT STREAM' },
      { id: 'mask', title: 'Deep U-Net Mask', desc: 'Active contour segmentation on dark slick anomalies', tag: 'INFERENCE' },
      { id: 'drift', title: 'Hydrodynamic Drift Model', desc: 'Wind vector & surface current velocity integration', tag: 'PREDICTION' },
      { id: 'alert', title: 'Coast Guard Dispatcher', desc: 'Automated maritime boundary threat indexing', tag: 'TELEMETRY' },
      { id: 'telemetry', title: 'Spectral Radiometry', desc: 'Thermal infrared anomaly validation (99.1%)', tag: 'VERIFICATION' }
    ]
  },
  {
    id: 'apollox',
    title: 'ApolloX',
    subtitle: 'Explainable ICU AI & Mortality Risk Trajectory Engine',
    badge: 'Clinical ML & Explainability',
    description: 'Trained on 1,04,557 real-world patient records from Apollo Hospitals. Predicts acute deterioration 6 hours in advance with SHAP-backed clinical feature attributions.',
    stats: [
      { label: 'Validated Records', val: '1,04,557' },
      { label: 'Lead Time', val: '6 Hours' },
      { label: 'AUROC', val: '0.928' }
    ],
    accent: '#FF0055',
    panels: [
      { id: 'telemetry', title: 'Physiological Streams', desc: 'Arterial BP, SpO2, Heart Rate, PaO2/FiO2 ratio', tag: 'VITAL SIGNS' },
      { id: 'shap', title: 'SHAP Feature Attribution', desc: 'Granular clinician insight for every high-risk alert', tag: 'EXPLAINABILITY' },
      { id: 'trajectory', title: '6h Sepsis Prognosis', desc: 'Recurrent transformer tracking temporal decay', tag: 'FORECAST' },
      { id: 'bedside', title: 'Clinician HUD', desc: 'Zero-cognitive-load bedside priority score', tag: 'CLINICAL UI' }
    ]
  },
  {
    id: 'campus',
    title: 'Smart Campus Connect',
    subtitle: 'Distributed Edge Mesh & Real-time Resource Orchestrator',
    badge: 'Distributed Systems & IoT',
    description: 'Campus-wide low-latency IoT mesh network linking environmental sensors, automated energy controllers, and live footfall density analytics.',
    stats: [
      { label: 'Edge Nodes', val: '240+ Active' },
      { label: 'Latency', val: '< 18ms p99' },
      { label: 'Energy Saved', val: '31.4%' }
    ],
    accent: '#7928CA',
    panels: [
      { id: 'mesh', title: 'ESP32 MQTT Mesh', desc: 'Self-healing wireless sensor network topology', tag: 'HARDWARE' },
      { id: 'stream', title: 'Event Broker', desc: 'High-throughput Kafka queue routing 5k msg/sec', tag: 'STREAMING' },
      { id: 'grid', title: 'Smart Grid Balancer', desc: 'PID-driven HVAC and lighting load shedding', tag: 'AUTOMATION' }
    ]
  }
];

export const EXPERIENCES = [
  {
    id: '01',
    company: 'Apollo Hospitals',
    role: 'AI Research & Engineering Intern',
    period: 'Clinical Informatics & AI Division',
    highlight: 'Analyzed 1,04,557 ICU clinical telemetry records',
    bullets: [
      'Engineered real-time multivariate time-series ingestion pipeline for continuous bedside monitor feeds.',
      'Trained explainable gradient boosting and temporal transformer models for septic shock onset prediction.',
      'Achieved 0.928 AUROC with clinician-facing SHAP waterfall visualizations for ICUs.'
    ],
    tags: ['PyTorch', 'SHAP', 'Time-Series', 'Clinical ML', 'FastAPI'],
    accent: '#FF0055'
  },
  {
    id: '02',
    company: 'Ramco Cements',
    role: 'Computer Vision & Edge Systems Intern',
    period: 'Industrial AI & Automation Lab',
    highlight: 'Real-time high-speed manufacturing defect classification',
    bullets: [
      'Deployed TensorRT-optimized YOLOv8 models onto NVIDIA Jetson Orin edge devices on active kiln conveyor lines.',
      'Reduced packaging tear and seal defect escapes by 42% under severe dust and variable illumination.',
      'Designed a resilient local microservice architecture with sub-25ms inference latency.'
    ],
    tags: ['TensorRT', 'YOLOv8', 'Edge AI', 'NVIDIA Jetson', 'C++ / OpenCV'],
    accent: '#00F5D4'
  },
  {
    id: '03',
    company: 'BetShoow',
    role: 'Full Stack & Distributed Systems Intern',
    period: 'Core Infrastructure Team',
    highlight: 'High-concurrency microservices & event-driven platform',
    bullets: [
      'Architected distributed WebSockets infrastructure supporting over 40,000 concurrent state updates.',
      'Optimized PostgreSQL queries, Redis caching tiers, and connection pooling for sub-10ms response times.',
      'Implemented automated CI/CD canary deployment pipelines and real-time observability telemetry.'
    ],
    tags: ['React', 'TypeScript', 'Node.js / Fastify', 'Redis', 'Docker / K8s'],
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
    title: '₹1,70,000 ODOO Combat Win',
    subtitle: 'National Hackathon 1st Place',
    desc: 'Championed an end-to-end enterprise logistics optimization platform with live graph vehicle routing.'
  },
  {
    title: '800+ LeetCode Solved',
    subtitle: 'Knight Rank (Top 5% Globally)',
    desc: 'Specialized in dynamic programming, graph theory, trees, and high-performance algorithms.'
  }
];
