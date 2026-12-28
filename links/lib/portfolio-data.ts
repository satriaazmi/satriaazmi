// Content for the long-form sections. Source: LinkedIn profile export and
// the latest CV (Satria_Musthofa_Azmi_CV.pdf). Nothing here is estimated;
// a section whose list is empty is not rendered.

export interface LinkRef {
  label: string;
  url: string;
}

export interface ExperienceEntry {
  id: string;
  role: string;
  org: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string[];
  links?: LinkRef[];
  photoSrc?: string;
  slotFilename?: string;
}

export interface OrgRole {
  title: string;
  start: string;
  end: string;
  current?: boolean;
  summary: string;
}

export interface OrgGroup {
  id: string;
  name: string;
  place: string;
  span: string;
  roles: OrgRole[];
  photoSrc?: string;
  slotFilename?: string;
}

export interface VolunteerEntry {
  id: string;
  role: string;
  event: string;
  org?: string;
  cause?: string;
  start: string;
  end: string;
  summary: string[];
  featured?: boolean;
  photoSrc?: string;
  slotFilename?: string;
}

export interface AwardEntry {
  id: string;
  year: string;
  month?: string;
  title: string;
  issuer: string;
  photoSrc?: string;
  slotFilename?: string;
}

export interface EducationEntry {
  id: string;
  school: string;
  program: string;
  start: string;
  end: string;
  score: { value: string; scale: string; label: string };
  notes: string[];
  photoSrc?: string;
  slotFilename?: string;
}

export interface SkillItem {
  name: string;
  evidence: string;
}

export interface SkillGroup {
  id: string;
  title: string;
  items: SkillItem[];
}

export const EXPERIENCE: ExperienceEntry[] = [
  {
    id: 'kemahasiswaan-intern',
    role: 'Intern',
    org: 'Directorate of Student and Alumni Affairs, Universitas Diponegoro',
    start: 'Jul 2026',
    end: 'Aug 2026',
    summary: [
      'Selected as 1 of 52 interns from 639 applicants.',
      'Supported large-scale operations for over 15,000 incoming students.',
    ],
    photoSrc: '/moments/01-kemahasiswaan.webp',
  },
  {
    id: 'ta-nonparametric',
    role: 'Assistant Lecturer, Non-Parametric Statistics',
    org: 'Department of Statistics, Universitas Diponegoro',
    start: 'Jan 2026',
    end: 'Jun 2026',
    summary: [
      'Ran weekly guidance sessions for 50+ students on distribution-free tests: Mann-Whitney U, Wilcoxon Signed-Rank, and Kruskal-Wallis.',
    ],
    links: [
      {
        label: 'Practicum module on GitHub',
        url: 'https://github.com/satriaazmi/NonParametric-Statistics-Module',
      },
    ],
    photoSrc: '/moments/06-asisten-nonparametrik.webp',
  },
  {
    id: 'ta-algorithms',
    role: 'Assistant Lecturer, Algorithms & Programming',
    org: 'Department of Statistics, Universitas Diponegoro',
    start: 'Sep 2025',
    end: 'Dec 2025',
    summary: [
      'Taught 40+ first-year students the basics of programming logic, data structures, and algorithms.',
    ],
    links: [
      {
        label: 'Practicum module on GitHub',
        url: 'https://github.com/satriaazmi/Algorithm-Programming-Lab',
      },
    ],
    photoSrc: '/moments/07-asisten-algoritma.webp',
  },
];

export const ORGANIZATIONS: OrgGroup[] = [
  {
    id: 'bem-undip',
    name: 'BEM Universitas Diponegoro',
    place: 'Semarang',
    span: 'Sep 2024 – Present',
    photoSrc: '/moments/03-bem-undip.webp',
    roles: [
      {
        title: 'Secretary, Kesejahteraan Mahasiswa Department',
        start: 'Feb 2026',
        end: 'Present',
        current: true,
        summary:
          'Runs administrative and financial governance for a department focused on the academic and psychological well-being of over 50,000 students.',
      },
      {
        title: 'Staff, Secretariat Bureau',
        start: 'Jan 2025',
        end: 'Jan 2026',
        summary:
          "Built and scheduled BEM Undip's monthly Instagram calendar and handled administration for the Harmonisasi Kampus & Kesejahteraan Mahasiswa division.",
      },
      {
        title: 'Intern, Secretariat Bureau',
        start: 'Sep 2024',
        end: 'Dec 2024',
        summary:
          'Built the project management planner for the Sobat Laut social initiative and was named Best Intern of the Secretariat Bureau.',
      },
    ],
  },
  {
    id: 'sc-scsi',
    name: 'Statistics Center UNDIP (SC-SCSI)',
    place: 'Semarang',
    span: 'Mar 2026 – Present',
    photoSrc: '/moments/04-sc-scsi.webp',
    roles: [
      {
        title: 'Staff of Data Analysis',
        start: 'Mar 2026',
        end: 'Present',
        current: true,
        summary:
          'Completed 8 client data analysis projects covering panel data, SEM-PLS, MRA, and path analysis using R, Python, and SPSS, with data quality checks on every deliverable.',
      },
    ],
  },
  {
    id: 'osis-man2kudus',
    name: 'OSIS MAN 2 Kudus',
    place: 'Kudus',
    span: 'Oct 2021 – Sep 2023',
    photoSrc: '/moments/08-osis-man2kudus.webp',
    roles: [
      {
        title: 'General Secretary',
        start: 'Oct 2022',
        end: 'Sep 2023',
        summary: 'Led the secretariat administration of OSIS MAN 2 Kudus as Head of Secretary.',
      },
      {
        title: 'Secretary 1',
        start: 'Oct 2021',
        end: 'Sep 2022',
        summary: 'Handled secretariat administration for OSIS MAN 2 Kudus.',
      },
    ],
  },
];

export const VOLUNTEER: VolunteerEntry[] = [
  {
    id: 'bakti-champions',
    role: 'Project Team Leader',
    event: 'Bakti Champions Movement',
    org: 'PT Bank Central Asia Tbk (BCA)',
    cause: 'Economic Empowerment',
    start: 'May 2026',
    end: 'Aug 2026',
    featured: true,
    photoSrc: '/moments/05-baktichampions.webp',
    summary: [
      'Led a 9-member student team on a community project for Tempe Sejahtera, a micro-business in Semarang.',
      'Ran field surveys and business diagnostics on branding, visibility, and payment systems.',
      'Delivered product diversification prototypes, a logo and banner, a Google Maps listing, and QRIS BCA integration via BCA Merchant.',
      'Unit economics and HPP calculations projected Rp6,000,000 in added monthly cash flow (13.3% revenue growth projection).',
    ],
  },
  {
    id: 'pilmapres',
    role: 'Secretary',
    event: 'PILMAPRES 2025',
    org: 'Universitas Diponegoro',
    start: 'Jul 2025',
    end: 'Oct 2025',
    photoSrc: '/volunteer/01-pilmapres.webp',
    summary: ['Drafted the project roadmap and timeline for running PILMAPRES 2025.'],
  },
  {
    id: 'ekspedisi-restorasi',
    role: 'Design & Decoration Staff',
    event: 'Ekspedisi Restorasi',
    org: 'BEM Universitas Diponegoro',
    cause: 'Environment',
    start: 'Jun 2025',
    end: 'Aug 2025',
    photoSrc: '/volunteer/02-ekspedisi-restorasi.webp',
    summary: ['Community service program to Karimun Jawa. Handled the grand launching and documentation.'],
  },
  {
    id: 'dokter-data',
    role: 'Competition Division Staff',
    event: 'Dokter Data 2025',
    org: 'Himasta Undip',
    start: 'May 2025',
    end: 'Sep 2025',
    photoSrc: '/volunteer/03-dokter-data.webp',
    summary: [
      'Ran the Data Analytics Olympiad (DAO): compiled the questions, worked with the judges, and hosted the final session.',
    ],
  },
  {
    id: 'statistics-back-to-society',
    role: 'Volunteer',
    event: 'Statistics Back to Society',
    org: 'Himasta Undip',
    start: 'May 2025',
    end: 'Oct 2025',
    photoSrc: '/volunteer/04-sbs.webp',
    summary: ['Secured IDR 2.5 million in funding from corporate partners and local businesses.'],
  },
  {
    id: 'sobat-laut',
    role: 'General Secretary',
    event: 'Sobat Laut Project, internship program',
    org: 'BEM Universitas Diponegoro',
    cause: 'Environment',
    start: 'Oct 2024',
    end: 'Present',
    photoSrc: '/volunteer/05-sobat-laut.webp',
    summary: ['Managed MoUs, reports, letters, and the project management plan.'],
  },
  {
    id: 'mef',
    role: '1st Secretary',
    event: 'Mandaku Education Fair (MEF)',
    cause: 'Education',
    start: 'Oct 2024',
    end: 'Jan 2025',
    photoSrc: '/volunteer/06-mef.webp',
    summary: ['Served as secretary for the MANDAKU Education Fair.'],
  },
  {
    id: 'dyresstica',
    role: '1st Secretary',
    event: 'Dyresstica',
    org: 'OSIS MAN 2 Kudus',
    cause: 'Education',
    start: 'Jul 2023',
    end: 'Sep 2023',
    photoSrc: '/volunteer/07-dyresstica.webp',
    summary: ['Managed event administration: proposals, letters, and MoUs.'],
  },
  {
    id: 'magnifesto',
    role: 'Design & Decoration Staff',
    event: 'MAGNIFESTO',
    org: 'OSIS MAN 2 Kudus',
    cause: 'Education',
    start: 'Sep 2022',
    end: 'Dec 2022',
    photoSrc: '/volunteer/08-magnifesto.webp',
    summary: ["Designed the event's Instagram feed."],
  },
];

export const AWARDS: AwardEntry[] = [
  {
    id: 'baktibca-best-performer-2026',
    year: '2026',
    month: 'Sep',
    title: 'Best Performer, National Summit 2026 Delegate (Universitas Diponegoro)',
    issuer: 'Beasiswa BaktiBCA',
    photoSrc: '/awards/01-baktibca-summit-2026.webp',
  },
  {
    id: 'gelar-rasa-2026',
    year: '2026',
    title: '3rd Place, Dashboard Analysis (Roots to Clarity)',
    issuer: 'Gelar Rasa 2026',
    photoSrc: '/awards/02-gelar-rasa-2026.webp',
  },
  {
    id: 'satria-data-bdc',
    year: '2026',
    title: 'Ranked 30th nationwide, Big Data Challenge',
    issuer: 'Satria Data 2026',
    photoSrc: '/awards/03-satria-data-bdc-2026.svg',
  },
  {
    id: 'bakti-bca',
    year: '2026',
    title: 'BaktiBCA Scholarship 2026 Awardee (BaktiChampions 2026)',
    issuer: 'BCA',
    photoSrc: '/awards/04-baktibca-awardee-2026.webp',
  },
  {
    id: 'best-young-staff',
    year: '2025',
    month: 'Dec',
    title: 'Best Young Staff 2025, Secretariat Bureau',
    issuer: 'BEM Universitas Diponegoro',
    photoSrc: '/awards/05-bem-best-young-staff-2025.webp',
  },
  {
    id: 'best-intern',
    year: '2024',
    month: 'Dec',
    title: 'Best Participant, Internship Program in Secretariat Bureau',
    issuer: 'BEM Universitas Diponegoro',
    photoSrc: '/awards/06-bem-best-intern-2024.webp',
  },
  {
    id: 'best-student',
    year: '2024',
    month: 'May',
    title: '2nd Best Student, Science Program',
    issuer: 'MAN 2 Kudus',
    photoSrc: '/awards/07-man2kudus-2nd-best-2024.webp',
  },
  {
    id: 'osnk-2023',
    year: '2023',
    month: 'Jun',
    title: '2nd Place, OSN-K Informatics, Kudus Region',
    issuer: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
    photoSrc: '/awards/08-osnk-2023.webp',
  },
  {
    id: 'osnk-2022',
    year: '2022',
    month: 'Jun',
    title: '2nd Place, OSN-K Informatics, Kudus Region',
    issuer: 'Kementerian Pendidikan, Kebudayaan, Riset, dan Teknologi',
    photoSrc: '/awards/09-osnk-2022.webp',
  },
];

export const EDUCATION: EducationEntry[] = [
  {
    id: 'undip',
    school: 'Universitas Diponegoro',
    program: 'B.S. in Statistics',
    start: 'Aug 2024',
    end: 'Aug 2028',
    score: { value: '3.98', scale: '/ 4.00', label: 'GPA, 88 credits' },
    notes: ['BaktiBCA Scholarship 2026 recipient (BaktiChampions 2026).'],
    photoSrc: '/moments/09-undip-campus.webp',
  },
  {
    id: 'man2kudus',
    school: 'MAN 2 Kudus',
    program: 'Science and Mathematics',
    start: 'Jul 2021',
    end: 'Jun 2024',
    score: { value: '92.81', scale: '/ 100', label: 'Final grade' },
    notes: ['2nd Best Student, Science Program.'],
    photoSrc: '/moments/10-man2kudus.webp',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'modeling',
    title: 'Modeling & Statistics',
    items: [
      { name: 'Time-series forecasting', evidence: 'PANENVISION' },
      { name: 'Mixed-Integer Linear Programming (MILP)', evidence: 'PANENVISION' },
      { name: 'Poisson GLM', evidence: 'UCL Simulation' },
      { name: 'Monte Carlo simulation', evidence: 'UCL Simulation' },
      { name: 'Network DEA with Simar-Wilson correction', evidence: 'RICEFLOW' },
      { name: 'SHAP interpretability', evidence: 'RICEFLOW' },
      { name: 'Spatial analytics, epidemiological models', evidence: 'Roots to Clarity' },
      { name: 'Non-parametric tests', evidence: 'Teaching' },
    ],
  },
  {
    id: 'dashboards',
    title: 'Data & Dashboards',
    items: [
      { name: 'Interactive web dashboards', evidence: '4 projects above' },
      { name: 'Python scripts behind dashboards', evidence: 'PANENVISION' },
      { name: 'Statistical consulting and data processing', evidence: 'SC-SCSI' },
      { name: 'Data quality checks on client deliverables', evidence: 'SC-SCSI' },
    ],
  },
  {
    id: 'tools',
    title: 'Tools',
    items: [
      { name: 'Python', evidence: 'Projects, SC-SCSI' },
      { name: 'R', evidence: 'Teaching, SC-SCSI' },
      { name: 'SPSS', evidence: 'SC-SCSI' },
      { name: 'SciPy', evidence: 'PANENVISION' },
      { name: 'React, TypeScript, TailwindCSS', evidence: 'Projects' },
      { name: 'Git & GitHub', evidence: 'github.com/satriaazmi' },
    ],
  },
];
