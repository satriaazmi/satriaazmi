export interface MomentItem {
  id: string;
  fig: string;
  title: string;
  context: string;
  year: string;
  caption: string;
  /** Slight physical contact-sheet tilt angle in degrees (desktop). */
  tilt: number;
  /** Accent tint for the honest archival placeholder before a real photo is added. */
  tone: 'blue' | 'red' | 'slate';
  /** Expected drop-in path inside /public/moments/ once provided by the owner. */
  slotFilename: string;
  /** Set to e.g. '/moments/01-kemahasiswaan.jpg' when the real photo is placed in /public/moments/. */
  photoSrc?: string;
}

export interface TechToken {
  id: string;
  label: string;
  short: string;
  category: 'language' | 'bi' | 'modeling' | 'web';
  evidence: string;
  accent: 'blue' | 'red' | 'ink';
}

export const MOMENTS: MomentItem[] = [
  {
    id: 'kemahasiswaan',
    fig: 'FIG. 01',
    title: 'Kemahasiswaan Intern',
    context: 'Directorate of Student & Alumni Affairs UNDIP',
    year: '2026',
    caption:
      'Selected as 1 of 52 interns from 639 applicants, supporting onboarding operations for 15,000+ incoming students.',
    tilt: -2.1,
    tone: 'blue',
    slotFilename: 'public/moments/01-kemahasiswaan.webp',
    photoSrc: '/moments/01-kemahasiswaan.webp',
  },
  {
    id: 'gelar-rasa',
    fig: 'FIG. 02',
    title: 'Gelar Rasa 2026',
    context: '3rd Place · Dashboard Analysis',
    year: '2026',
    caption:
      'Presenting Roots to Clarity, an air quality and clinical readiness dashboard across 27 stations and 27 hospitals.',
    tilt: 1.6,
    tone: 'red',
    slotFilename: 'public/moments/02-gelar-rasa.webp',
    photoSrc: '/moments/02-gelar-rasa.webp',
  },
  {
    id: 'bem-undip',
    fig: 'FIG. 03',
    title: 'BEM Universitas Diponegoro',
    context: 'Secretary · Kesejahteraan Mahasiswa',
    year: '2024-2026',
    caption:
      'Administrative and financial governance supporting student welfare for 50,000+ students; Best Intern & Best Young Staff.',
    tilt: -1.4,
    tone: 'slate',
    slotFilename: 'public/moments/03-bem-undip.webp',
    photoSrc: '/moments/03-bem-undip.webp',
  },
  {
    id: 'sc-scsi',
    fig: 'FIG. 04',
    title: 'Statistics Center (SC-SCSI)',
    context: 'Data Analysis Staff',
    year: '2026',
    caption:
      'Delivered 8 client statistical analysis projects covering panel data, SEM-PLS, MRA, and path analysis in R, Python, and SPSS.',
    tilt: 2.0,
    tone: 'blue',
    slotFilename: 'public/moments/04-sc-scsi.webp',
    photoSrc: '/moments/04-sc-scsi.webp',
  },
  {
    id: 'baktichampions',
    fig: 'FIG. 05',
    title: 'BaktiChampions 2026',
    context: 'Project Leader & National Summit Top Performer',
    year: '2026',
    caption:
      'Led a 9-member team for Tempe Sejahtera UMKM under BaktiChampionsMovement and named Best Performer at National Summit 2026.',
    tilt: -1.8,
    tone: 'red',
    slotFilename: 'public/moments/05-baktichampions.webp',
    photoSrc: '/moments/05-baktichampions.webp',
  },
  {
    id: 'teaching-campus',
    fig: 'FIG. 06',
    title: 'Lab Teaching & Campus',
    context: 'Assistant Lecturer · Department of Statistics',
    year: '2025-2026',
    caption:
      'Weekly R lab sessions for 90+ students across Non-Parametric Statistics and Algorithms & Programming.',
    tilt: 1.3,
    tone: 'slate',
    slotFilename: 'public/moments/06-asisten-nonparametrik.webp',
    photoSrc: '/moments/06-asisten-nonparametrik.webp',
  },
];

export const TECH_TOKENS: TechToken[] = [
  {
    id: 'python',
    label: 'Python',
    short: 'Py',
    category: 'language',
    evidence: 'PANENVISION, RICEFLOW, UCL Simulation, BDC-2026, SC-SCSI',
    accent: 'blue',
  },
  {
    id: 'r-lang',
    label: 'R',
    short: 'R',
    category: 'language',
    evidence: 'Non-Parametric & Algorithms Lab Modules, SC-SCSI Consulting',
    accent: 'ink',
  },
  {
    id: 'power-bi',
    label: 'Power BI',
    short: 'PBI',
    category: 'bi',
    evidence: 'KOMPAS TERDIDIK 2-Page DAX Policy Simulator (DAC Data Slayer 4.0)',
    accent: 'red',
  },
  {
    id: 'sql',
    label: 'SQL',
    short: 'SQL',
    category: 'language',
    evidence: 'Relational extraction, panel preparation & aggregation pipelines',
    accent: 'blue',
  },
  {
    id: 'lightgbm',
    label: 'LightGBM',
    short: 'LGB',
    category: 'modeling',
    evidence: 'PANENVISION Quantile Forecasting (MASE 0.312) & Bengawan Solo TMA',
    accent: 'ink',
  },
  {
    id: 'scipy-milp',
    label: 'SciPy MILP',
    short: 'OPT',
    category: 'modeling',
    evidence: 'PANENVISION Agri-GotongRoyong 110-route distribution optimization',
    accent: 'red',
  },
  {
    id: 'catboost',
    label: 'CatBoost',
    short: 'CAT',
    category: 'modeling',
    evidence: 'Bengawan Solo 30-station spatio-temporal water level forecasting',
    accent: 'blue',
  },
  {
    id: 'spss',
    label: 'SPSS',
    short: 'SPS',
    category: 'bi',
    evidence: 'SC-SCSI 8 client data analyses (MRA, path analysis, diagnostics)',
    accent: 'ink',
  },
  {
    id: 'eviews',
    label: 'EViews',
    short: 'EVW',
    category: 'modeling',
    evidence: 'Panel econometrics & econometric diagnostic workflows',
    accent: 'blue',
  },
  {
    id: 'minitab',
    label: 'Minitab',
    short: 'MTB',
    category: 'bi',
    evidence: 'Applied statistical quality and hypothesis testing workflows',
    accent: 'red',
  },
  {
    id: 'react-ts',
    label: 'React & TS',
    short: 'TS',
    category: 'web',
    evidence: '4 deployed interactive web dashboards (Vercel) & portfolio site',
    accent: 'blue',
  },
  {
    id: 'git',
    label: 'Git & GitHub',
    short: 'Git',
    category: 'web',
    evidence: 'Open-source repositories & lab modules at github.com/satriaazmi',
    accent: 'ink',
  },
];
