export interface ProfileLink {
  id: 'github' | 'linkedin' | 'email';
  title: string;
  subtitle: string;
  handle: string;
  url: string;
  external: boolean;
}

export interface Project {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  category: 'dashboard' | 'ml';
  headlineMetric: string;
  problem: string;
  approach: string;
  highlights: string[];
  year?: string;
  context?: string;
  /** Home-screen capture of the live dashboard, served from /public. */
  screenshot?: string;
  tags?: string[];
  url: string;
  ctaLabel?: string;
  repoUrl?: string;
  repoNote?: string;
}

export const OWNER_PROFILE = {
  name: "Satria Musthofa 'Azmi",
  role: 'Statistics Undergraduate, Universitas Diponegoro',
  gpa: 'GPA 3.98 / 4.00',
  focus: 'Machine Learning · Statistical Modeling · Interactive Dashboards',
  position:
    'I build forecasting, simulation, and optimization models, then ship them as interactive web dashboards.',
  location: 'Demak, Central Java, Indonesia',
  locationShort: 'Demak, Central Java',
  email: 'azmipro93@gmail.com',
  /** Transparent waist-up portrait cutout, 699 x 1280. */
  photoSrc: '/profile-hero.webp',
  /** Verified 8-page PDF portfolio served statically from /public. */
  portfolioPdfUrl: '/Satria_Musthofa_Azmi_Portfolio_2026.pdf',
};

export const PROFILE_LINKS: ProfileLink[] = [
  {
    id: 'github',
    title: 'GitHub',
    subtitle: 'Code & Repositories',
    handle: 'github.com/satriaazmi',
    url: 'https://github.com/satriaazmi',
    external: true,
  },
  {
    id: 'linkedin',
    title: 'LinkedIn',
    subtitle: 'Professional Profile',
    handle: 'linkedin.com/in/satriaazmi',
    url: 'https://www.linkedin.com/in/satriaazmi/',
    external: true,
  },
  {
    id: 'email',
    title: 'Email',
    subtitle: 'Direct Contact',
    handle: 'azmipro93@gmail.com',
    url: 'mailto:azmipro93@gmail.com',
    external: false,
  },
];

export const PROJECTS: Project[] = [
  {
    id: 'panenvision',
    title: 'PANENVISION',
    subtitle: 'Food Security Command Center',
    category: 'dashboard',
    headlineMetric: 'MASE 0.312 · 110 MILP Routes',
    description:
      'Central Java needs to see regional food supply and demand imbalances early. A forecasting ensemble (MASE 0.312) feeds MILP distribution optimisation that plans commodity flows to cut transport costs.',
    problem:
      'Regional food supply and demand imbalances across 35 Central Java regencies often surface too late, driving avoidable inter-district transport costs and localized deficits.',
    approach:
      'Paired a LightGBM quantile forecasting ensemble (P10, P50, P90 scenarios) on 2019-2025 monthly series with a Robust Mixed-Integer Linear Programming (MILP Agri-GotongRoyong) router.',
    highlights: [
      'Achieved MASE 0.312 against naive seasonal baselines across provincial commodity series.',
      'Computed 110 prioritized surplus-to-deficit distribution routes across 8 surplus and 27 deficit regencies in the Dec 2025 test window.',
      'Modeled 498,073 tons/month provincial production and 248,664 tons total deficit with interactive scenario switching.',
    ],
    year: '2026',
    context: 'Satria Data SEC',
    tags: ['LightGBM', 'MILP Optimization', 'React & TS'],
    url: 'https://panenvision-jateng.vercel.app/',
    screenshot: '/projects/panenvision.webp',
    repoNote: 'Private repo: github.com/satriaazmi/panenvision',
  },
  {
    id: 'roots-to-clarity',
    title: 'Roots to Clarity',
    subtitle: 'Air Quality & Health Intelligence',
    category: 'dashboard',
    headlineMetric: '3rd Place · 1,018 Observed Days',
    description:
      'Air pollution and wildfire smoke put population health at risk. Spatial analytics and epidemiological models drive a health impact dashboard across 27 monitoring stations and 27 hospitals.',
    problem:
      'Raw ISPU and PM2.5 sensor logs rarely translate into actionable clinical readiness alerts for vulnerable groups during seasonal wildfire smoke surges.',
    approach:
      'Combined multi-station spatial air-quality monitoring across 5 major Indonesian islands with meteorological drivers (wind vector, humidity, temperature) and epidemiological risk thresholds.',
    highlights: [
      'Awarded 3rd Place in Dashboard Analysis at Gelar Rasa 2026.',
      'Tracks 1,018 observed days (2024-2026) and catalogs 98 extreme smoke episodes across dry and wet seasons.',
      'Pairs 27 monitoring stations directly with 27 referral hospitals and clinical guidance for asthma, COPD, and pediatric cohorts.',
    ],
    year: '2026',
    context: 'Gelar Rasa 2026 · 3rd Place',
    tags: ['Spatial Analytics', 'Epidemiology', 'Gelar Rasa 2026'],
    url: 'https://roots-to-clarity.vercel.app/',
    screenshot: '/projects/roots-to-clarity.webp',
  },
  {
    id: 'ucl-simulation',
    title: 'UEFA Champions League Simulation',
    subtitle: 'Monte Carlo & Poisson GLM Dashboard',
    category: 'dashboard',
    headlineMetric: '50,000 Replications · 2,867 Matches',
    description:
      'Estimates club progression probabilities for the Swiss-format 2026/27 tournament. A Poisson GLM on 2,867 UEFA matches drives 50,000 Monte Carlo tournament replications and a real-time What-If bracket simulation.',
    problem:
      'The 36-club Swiss league phase creates complex interdependent qualification cutoffs that standard league tables cannot project reliably.',
    approach:
      'Trained a Poisson GLM on 2,867 historical UEFA matches paired with exponentially time-decayed Dynamic Elo ratings, executed via Web Workers for instant 50,000-run What-If simulations.',
    highlights: [
      'Evaluated out-of-sample on 691 European matches with GLM deviance of 1.4376.',
      'Simulates all 36 clubs across league phase and official paired knockout brackets in real time in the browser.',
      'Includes an interactive Magic Points Explorer showing cumulative Top 8 and Playoff qualification odds.',
    ],
    year: '2026',
    context: 'Independent Stochastic Model',
    tags: ['Poisson GLM', '50k Monte Carlo', 'Web Workers'],
    url: 'https://ucl-simulation-dashboard.vercel.app/',
    screenshot: '/projects/ucl-simulation.webp',
    repoUrl: 'https://github.com/satriaazmi/ucl-simulation-dashboard',
  },
  {
    id: 'riceflow',
    title: 'RICEFLOW',
    subtitle: 'Rice Supply Chain Decision Support',
    category: 'dashboard',
    headlineMetric: '815 DMUs · 59.1% Cost Slack',
    description:
      'Diagnoses where rice supply chain efficiency drops across West Java regencies. Network DEA with Simar-Wilson correction scores each stage, and SHAP interpretability explains the bottlenecks.',
    problem:
      'Pinpointing margin leakage and input waste across multi-tier agricultural supply chains is hard when each stage operates at a different scale.',
    approach:
      'Scored 815 production units across 5 regions and 5 stages (Farmer, Mill, Collector, Wholesale, Retail) with Network DEA + Simar-Wilson bootstrap correction, Random Forest, and SHAP.',
    highlights: [
      'Measured 67.8% average BCC chain efficiency across 815 DMUs in West Java.',
      'Isolated Wholesale as the critical bottleneck (59.9% BCC, Scale Eff. 0.275) with up to 59.1% cost-reduction slack.',
      'Achieved 0.846 ROC-AUC on bottleneck classification and 0.924 R² on output prediction regression.',
    ],
    year: '2026',
    context: 'FIT Competition 2026',
    tags: ['Network DEA', 'Simar-Wilson', 'SHAP'],
    url: 'https://riceflowdek-uetc.vercel.app/',
    screenshot: '/projects/riceflow.webp',
  },
  {
    id: 'kompas-terdidik',
    title: 'KOMPAS TERDIDIK',
    subtitle: 'Educated Unemployment & Vocational Mismatch',
    category: 'dashboard',
    headlineMetric: '35 Regencies · 3-Lever DAX Sim',
    description:
      'Analyzes educated unemployment across 35 Central Java regencies and cities from 2020-2024 BPS panel data. Pairs K-Medoids (PAM) clustering and Random Effects panel regression with a 3-lever policy simulator in Power BI.',
    problem:
      'Senior high, vocational (SMK), and university graduates in Central Java face higher unemployment than primary/junior-high cohorts (6.36% vs. 2.94%).',
    approach:
      'Combined Robust MCD outlier auditing, K-Medoids (PAM, k=4) regional clustering, and Random Effects Panel Regression with Time Dummies and Clustered SE inside a 2-page Power BI dashboard.',
    highlights: [
      'Flagged 7 extreme-pattern districts via Robust MCD (Brebes, Cilacap, Tegal, and western corridor peers).',
      'Corrected vocational denominator bias by integrating Madrasah Aliyah (56.0% true SMK share) and surfaced 16 districts below UMK.',
      'Embedded a 3-lever What-If policy simulator with 95% confidence intervals built natively in Power BI DAX.',
    ],
    year: '2026',
    context: 'DAC Data Slayer 4.0',
    tags: ['Power BI & DAX', 'Panel Econometrics', 'K-Medoids'],
    url: 'https://github.com/satriaazmi/dac-dataslayer4-jateng',
    ctaLabel: 'Open Repository',
    screenshot: '/projects/kompas-terdidik.webp',
    repoUrl: 'https://github.com/satriaazmi/dac-dataslayer4-jateng',
  },
];

export const ML_PROJECTS: Project[] = [
  {
    id: 'bdc-waste-classification',
    title: 'BDC-2026 Waste Classification',
    subtitle: 'Label-Noise Audited Vision Ensemble',
    category: 'ml',
    headlineMetric: '99.51% Macro-F1 · Top 30 Nationwide',
    description:
      'Multi-class solid waste computer vision pipeline on 26,500+ images for Satria Data Big Data Challenge 2026. Implements Cleanlab OOF label-noise auditing, probability calibration, and Test-Time Augmentation.',
    problem:
      'Large-scale multi-class waste image datasets contain systematic mislabels and class ambiguity that cap standard fine-tuned vision models.',
    approach:
      'Ensembled SigLIP2 and ConvNeXt vision backbones in PyTorch with Cleanlab Out-of-Fold (OOF) label-noise auditing, post-hoc probability calibration, and multi-view Test-Time Augmentation (TTA).',
    highlights: [
      'Reached 99.51% Macro-F1 and ranked 30th nationwide at Satria Data Big Data Challenge 2026.',
      'Processed 26,500+ labeled images with reproducible OOF noise detection before final ensemble training.',
      'Calibrated predicted probabilities to prevent overconfident errors on visually overlapping waste classes.',
    ],
    year: '2026',
    context: 'Satria Data BDC · Ranked 30th',
    screenshot: '/projects/bdc-waste-classification.svg',
    tags: ['PyTorch', 'SigLIP2 & ConvNeXt', 'Cleanlab OOF'],
    url: 'https://github.com/satriaazmi/BDC-2026-Waste-Classification',
    ctaLabel: 'Open Repository',
    repoUrl: 'https://github.com/satriaazmi/BDC-2026-Waste-Classification',
  },
  {
    id: 'bengawan-solo-tma',
    title: 'Bengawan Solo TMA Forecasting',
    subtitle: 'Spatio-Temporal Physical ML Hydro-Informatics',
    category: 'ml',
    headlineMetric: '30 River Stations · 242-Day Horizon',
    description:
      'Forecasts river water levels (TMA) across 30 stations in the Bengawan Solo Basin over a 242-day horizon. Combines LightGBM and CatBoost with Manning rating curve log-stage transforms and spatial kriging.',
    problem:
      'Multi-station river stage forecasting degrades over long horizons when physical hydraulic relationships and upstream-downstream soil moisture lags are ignored.',
    approach:
      'Engineered Manning rating curve log-stage transforms, multi-depth soil moisture gradient features, and spatial kriging inputs for LightGBM and CatBoost models.',
    highlights: [
      'Modeled 30 monitoring stations simultaneously across a 242-day forecast horizon for UNS Statistics & Data Science 2026.',
      'Integrated physical hydraulic transformations with gradient-boosted trees for stable long-range predictions.',
      'Published reproducible feature engineering and validation code on GitHub.',
    ],
    year: '2026',
    context: 'UNS Statistics & Data Science 2026',
    screenshot: '/projects/bengawan-solo-tma.svg',
    tags: ['LightGBM', 'CatBoost', 'Spatial Kriging'],
    url: 'https://github.com/satriaazmi/Bengawan-Solo-TMA-Forecasting',
    ctaLabel: 'Open Repository',
    repoUrl: 'https://github.com/satriaazmi/Bengawan-Solo-TMA-Forecasting',
  },
];

export const ALL_ARCHIVE_PROJECTS: Project[] = [...PROJECTS, ...ML_PROJECTS];
