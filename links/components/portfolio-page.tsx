'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useTransform,
} from 'motion/react';
import Elias, { type EliasBook } from '@/components/ui/elias-author-hero';
import { ParticleCanvas } from '@/components/ui/particle-canvas';
import { SectionNav, type NavItem } from '@/components/section-nav';
import { OverviewBento } from '@/components/sections/overview-bento';
import { CredentialsBand } from '@/components/sections/credentials-band';
import { PortfolioPortalTransition } from '@/components/sections/portfolio-portal';
import { PortfolioArchive } from '@/components/sections/portfolio-archive';
import { CaseStudyModal } from '@/components/sections/case-study-modal';
import { KineticRibbon } from '@/components/sections/kinetic-ribbon';
import { MomentsContactSheet } from '@/components/sections/moments-contact-sheet';
import { PhysicsSkillsFooter } from '@/components/sections/physics-skills-footer';
import {
  ALL_ARCHIVE_PROJECTS,
  OWNER_PROFILE,
  PROFILE_LINKS,
  PROJECTS,
  type Project,
} from '@/lib/site-data';
import {
  AWARDS,
  EDUCATION,
  EXPERIENCE,
  ORGANIZATIONS,
  SKILL_GROUPS,
  VOLUNTEER,
} from '@/lib/portfolio-data';
import { MOMENTS, TECH_TOKENS } from '@/lib/moments-data';

const NAV_ITEMS: NavItem[] = [
  { id: 'education', label: 'Education', show: EDUCATION.length > 0 },
  { id: 'experience', label: 'Experience', show: EXPERIENCE.length > 0 },
  {
    id: 'organizations',
    label: 'Organizations',
    show: ORGANIZATIONS.some((g) => g.roles.length > 0),
  },
  { id: 'volunteer', label: 'Volunteer', show: VOLUNTEER.length > 0 },
  { id: 'projects', label: 'Projects', show: PROJECTS.length > 0 },
  { id: 'awards', label: 'Awards', show: AWARDS.length > 0 },
  {
    id: 'skills',
    label: 'Skills',
    show: SKILL_GROUPS.some((g) => g.items.length > 0),
  },
  { id: 'contact', label: 'Contact', show: true },
]
  .filter((item) => item.show)
  .map(({ id, label }) => ({ id, label }));

const HERO_DOSSIERS: EliasBook[] = [
  {
    label: 'Featured Project',
    title: 'PANENVISION',
    coverLines: ['PANEN', 'VISION', 'JATENG'],
    topics: ['Forecasting', 'MILP'],
    art: 'grid',
    colors: { cover: '#e8f0fe', type: '#111318', spine: '#1a73e8' },
    chapter: 'Satria Data SEC · 2026',
    chapterTitle: 'Food Security Command Center',
    text: PROJECTS[0].description,
    href: `#mission-${PROJECTS[0].id}`,
  },
  {
    label: 'Featured Project',
    title: 'Roots to Clarity',
    coverLines: ['ROOTS', 'TO', 'CLARITY'],
    topics: ['Spatial', 'Health'],
    art: 'radar',
    colors: { cover: '#fce8e6', type: '#111318', spine: '#d93025' },
    chapter: 'Gelar Rasa 2026',
    chapterTitle: 'Air Quality & Health Intelligence',
    text: PROJECTS[1].description,
    href: `#mission-${PROJECTS[1].id}`,
  },
  {
    label: 'Featured Project',
    title: 'UCL Simulation',
    coverLines: ['UCL', 'MONTE', 'CARLO'],
    topics: ['Poisson GLM', '50k Runs'],
    art: 'orbit',
    colors: { cover: '#e8edf5', type: '#111318', spine: '#1a73e8' },
    chapter: 'Tournament Model · 2026',
    chapterTitle: 'Monte Carlo & Poisson GLM',
    text: PROJECTS[2].description,
    href: `#mission-${PROJECTS[2].id}`,
  },
  {
    label: 'Featured Project',
    title: 'RICEFLOW',
    coverLines: ['RICE', 'FLOW', 'DEA'],
    topics: ['Network DEA', 'SHAP'],
    art: 'bars',
    colors: { cover: '#eef3fb', type: '#111318', spine: '#1967d2' },
    chapter: 'FIT Competition 2026',
    chapterTitle: 'Rice Supply Chain Support',
    text: PROJECTS[3].description,
    href: `#mission-${PROJECTS[3].id}`,
  },
  {
    label: 'Featured Project',
    title: 'KOMPAS TERDIDIK',
    coverLines: ['KOMPAS', 'TERDIDIK', 'JATENG'],
    topics: ['Power BI', 'Panel REM'],
    art: 'map',
    colors: { cover: '#f8eded', type: '#111318', spine: '#d93025' },
    chapter: 'DAC Data Slayer 4.0 · 2026',
    chapterTitle: 'Educated Unemployment Panel',
    text: PROJECTS[4].description,
    href: `#mission-${PROJECTS[4].id}`,
  },
];

const HERO_NOTES = {
  eyebrow: 'Field notes',
  greeting: 'Highlights,',
  stamp: 'Logged',
  postmark: 'UNDIP',
  seal: 'SA',
  sealing: 'Archived note',
  messages: [
    'BaktiChampions 2026: Project Leader for BaktiChampionsMovement (Tempe Sejahtera UMKM) and National Summit Top Performer.',
    'SC-SCSI Data Analysis Staff: completed 8 client data analysis projects covering panel data, SEM-PLS, MRA, and path analysis.',
    'BEM Universitas Diponegoro: Secretary of Kesejahteraan Mahasiswa (50,000+ students), previously Best Intern and Best Young Staff.',
  ],
  counter: 'Note',
};

export function PortfolioPage() {
  const darkSheetRef = useRef<HTMLDivElement | null>(null);
  const navTimerRef = useRef<number | null>(null);
  const [darkNavVisible, setDarkNavVisible] = useState(false);
  const [archiveTab, setArchiveTab] = useState<'projects' | 'awards'>('projects');
  const [credentialTab, setCredentialTab] = useState<'organizations' | 'volunteer'>(
    'organizations'
  );
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const reduceMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: darkSheetRef,
    offset: ['start end', 'start start'],
  });

  // Reveal the sticky portfolio navbar smoothly ~280ms after the dark curtain settles
  useMotionValueEvent(scrollYProgress, 'change', (latest) => {
    if (latest >= 0.86) {
      if (navTimerRef.current === null && !darkNavVisible) {
        navTimerRef.current = window.setTimeout(() => {
          setDarkNavVisible(true);
          navTimerRef.current = null;
        }, 280);
      }
    } else if (latest < 0.72) {
      if (navTimerRef.current !== null) {
        window.clearTimeout(navTimerRef.current);
        navTimerRef.current = null;
      }
      if (darkNavVisible) setDarkNavVisible(false);
    }
  });

  useEffect(() => {
    return () => {
      if (navTimerRef.current !== null) window.clearTimeout(navTimerRef.current);
    };
  }, []);

  const syncTabsForTarget = useCallback((id: string) => {
    if (id === 'projects' || id.startsWith('mission-')) setArchiveTab('projects');
    if (id === 'awards') setArchiveTab('awards');
    if (id === 'organizations') setCredentialTab('organizations');
    if (id === 'volunteer') setCredentialTab('volunteer');
  }, []);

  // Keep tabs aligned when links from the untouched Stage 1 hero navbar update window.location.hash
  useEffect(() => {
    const syncFromHash = () => {
      const id = window.location.hash.replace(/^#/, '');
      if (id) syncTabsForTarget(id);
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, [syncTabsForTarget]);

  const scrollToElement = useCallback(
    (id: string) => {
      syncTabsForTarget(id);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(id);
        el?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    },
    [reduceMotion, syncTabsForTarget]
  );

  const handleJumpToArchive = useCallback(
    (tab: 'projects' | 'awards') => {
      setArchiveTab(tab);
      window.requestAnimationFrame(() => {
        const el = document.getElementById(tab === 'awards' ? 'awards' : 'projects');
        el?.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'start' });
      });
    },
    [reduceMotion]
  );

  const heroScale = useTransform(scrollYProgress, [0, 1], [1, 0.935]);
  const heroOpacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);
  const sheetFactor = useTransform(scrollYProgress, [0, 0.22, 0.54, 0.88], [1, 0.48, 0.12, 0]);
  const sheetClipPath = useMotionTemplate`inset(0% calc(var(--sheet-max-inset, 28%) * ${sheetFactor}) 0% calc(var(--sheet-max-inset, 28%) * ${sheetFactor}) round calc(var(--sheet-max-radius, 56px) * ${sheetFactor}) calc(var(--sheet-max-radius, 56px) * ${sheetFactor}) 0px 0px)`;

  return (
    <div id="top" className="relative min-h-screen w-full overflow-x-clip bg-[#ffffff]">
      <a
        href="#projects"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-[#1a73e8] focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-white focus:outline-2 focus:outline-offset-2 focus:outline-[#d93025]"
      >
        Skip to portfolio content
      </a>

      {/* Stage 1: Untouched white editorial landing hero */}
      <div className="relative z-10 bg-[#ffffff] lg:sticky lg:top-0">
        <motion.div
          style={
            reduceMotion
              ? undefined
              : { scale: heroScale, opacity: heroOpacity, transformOrigin: 'center bottom' }
          }
        >
          <Elias
            brand={{ name: "'AZMI", href: '#top' }}
            navLinks={{
              left: [
                { label: 'Education', href: '#education' },
                { label: 'Experience', href: '#experience' },
                { label: 'Organizations', href: '#organizations' },
                { label: 'Volunteer', href: '#volunteer' },
              ],
              right: [
                { label: 'Projects', href: '#projects' },
                { label: 'Awards', href: '#awards' },
                { label: 'Skills', href: '#skills' },
              ],
            }}
            navCta={{ label: 'Contact', href: '#contact' }}
            name={{ first: 'SATRIA', last: "'AZMI" }}
            intro={{
              roles: ['Statistics', 'Machine Learning', 'Dashboards'],
              headline: [
                'Forecasting, simulation,',
                'and optimization models',
                'as live dashboards.',
              ],
              description: `${OWNER_PROFILE.role} (${OWNER_PROFILE.gpa}), based in ${OWNER_PROFILE.locationShort}.`,
            }}
            portrait={{
              src: OWNER_PROFILE.photoSrc,
              width: 699,
              height: 1280,
              alt: "Satria Musthofa 'Azmi in a dark navy jacket",
            }}
            books={HERO_DOSSIERS}
            bookCard={{
              href: '#projects',
              open: 'Open',
              close: 'Close and show next project',
              folio: '1',
            }}
            letter={HERO_NOTES}
            socialLinks={PROFILE_LINKS.map((p) => ({
              label: p.title,
              href: p.url,
              external: p.external,
            }))}
            scrollHint={{ label: 'Scroll to work', href: '#projects' }}
          />
        </motion.div>
      </div>

      {/* Stage 2: Redesigned multi-zone interactive portfolio sheet */}
      <motion.div
        ref={darkSheetRef}
        style={reduceMotion ? undefined : { clipPath: sheetClipPath }}
        className="relative z-20 min-h-screen w-full bg-[#080a0f] text-ink shadow-[0_-24px_64px_-24px_rgba(8,10,15,0.55)]"
      >
        {/* Zone 1 (Dark Obsidian + ParticleCanvas): Bento Overview, 3 Dossiers & Credentials */}
        <div className="relative">
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
            <div className="sticky top-0 h-screen w-full overflow-hidden">
              <ParticleCanvas
                particles={520}
                particleBaseLight={46}
                particleAddedLight={36}
                sourceBaseDist={280}
                sourceVariedDist={110}
                enableTrails={false}
              />
            </div>
          </div>

          <div className="relative z-10 mx-auto w-full max-w-[1280px] px-4 sm:px-6 lg:px-10">
            <OverviewBento
              projects={PROJECTS}
              totalProjectsCount={ALL_ARCHIVE_PROJECTS.length}
              awardsCount={AWARDS.length}
              pdfUrl={OWNER_PROFILE.portfolioPdfUrl}
              onSelectProject={setSelectedProject}
              onJumpToArchive={handleJumpToArchive}
              onJumpToSection={scrollToElement}
            />

            <CredentialsBand
              education={EDUCATION}
              experience={EXPERIENCE}
              organizations={ORGANIZATIONS}
              volunteer={VOLUNTEER}
              activeTab={credentialTab}
              onTabChange={setCredentialTab}
            />
          </div>

          {/* Transition 3: Scroll-pinned PORTFOLIO zoom-through portal wiping dark -> pure white */}
          <div className="relative z-10">
            <PortfolioPortalTransition />
          </div>
        </div>

        {/* Zone 2 (Crisp Light Editorial): Tabbed Portfolio Archive, Kinetic Ribbon & Polaroids */}
        <main id="portfolio-content" className="relative z-10">
          <PortfolioArchive
            projects={ALL_ARCHIVE_PROJECTS}
            awards={AWARDS}
            activeTab={archiveTab}
            onTabChange={setArchiveTab}
            onSelectProject={setSelectedProject}
          />

          <KineticRibbon />

          <MomentsContactSheet moments={MOMENTS} />
        </main>

        {/* Zone 3 (Direct Contact + Interactive 2D Physics Tech-Stack Footer) */}
        <div className="relative z-10">
          <PhysicsSkillsFooter
            name={OWNER_PROFILE.name}
            affiliation={OWNER_PROFILE.role}
            location={OWNER_PROFILE.location}
            email={OWNER_PROFILE.email}
            pdfUrl={OWNER_PROFILE.portfolioPdfUrl}
            profiles={PROFILE_LINKS}
            tokens={TECH_TOKENS}
          />
        </div>
      </motion.div>

      <SectionNav
        items={NAV_ITEMS}
        visible={darkNavVisible}
        activeArchiveTab={archiveTab}
        activeCredentialTab={credentialTab}
        onNavigateSection={syncTabsForTarget}
      />

      <CaseStudyModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </div>
  );
}
