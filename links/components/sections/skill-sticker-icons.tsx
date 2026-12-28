'use client';

import React from 'react';

export type StickerShape = 'squircle' | 'circle' | 'hex';

export interface StickerVisual {
  shape: StickerShape;
  bg: string;
  renderIcon: () => React.ReactNode;
}

/**
 * Pure vector brand/tool icons (zero text words) styled as crisp die-cut stickers.
 */
export const SKILL_STICKER_VISUALS: Record<string, StickerVisual> = {
  python: {
    shape: 'squircle',
    bg: '#1c2436',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <path
          d="M23.8 8c-6.8 0-6.4 2.9-6.4 2.9v3.1h6.6v1H14.8S10 14.5 10 21.6c0 7 4.2 6.8 4.2 6.8h2.5v-3.3s-.1-4.2 4.1-4.2h7s3.9.1 3.9-3.8v-6.4S32.3 8 23.8 8zm-3.7 2.2a1.3 1.3 0 1 1 0 2.6 1.3 1.3 0 0 1 0-2.6z"
          fill="#4b8bbe"
        />
        <path
          d="M24.2 40c6.8 0 6.4-2.9 6.4-2.9V34h-6.6v-1h9.2S38 33.5 38 26.4c0-7-4.2-6.8-4.2-6.8h-2.5v3.3s.1 4.2-4.1 4.2h-7s-3.9-.1-3.9 3.8v6.4S15.7 40 24.2 40zm3.7-2.2a1.3 1.3 0 1 1 0-2.6 1.3 1.3 0 0 1 0 2.6z"
          fill="#ffd43b"
        />
      </svg>
    ),
  },
  'r-lang': {
    shape: 'circle',
    bg: '#23599c',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <ellipse
          cx="22"
          cy="24"
          rx="14"
          ry="10"
          fill="none"
          stroke="#cbd5e1"
          strokeWidth="3.2"
          opacity="0.88"
        />
        <path
          d="M21 15h8.2c3.8 0 6.3 2 6.3 5.2 0 2.4-1.4 4.1-3.8 4.8l4.5 8h-4.7l-3.9-7.3H25V33h-4V15zm4 3.4v4.3h3.7c1.6 0 2.6-.8 2.6-2.2 0-1.4-1-2.1-2.6-2.1H25z"
          fill="#ffffff"
        />
      </svg>
    ),
  },
  'power-bi': {
    shape: 'squircle',
    bg: '#16181f',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <rect x="11" y="25" width="6.5" height="12" rx="2" fill="#f59e0b" />
        <rect x="20.75" y="18" width="6.5" height="19" rx="2" fill="#fbbf24" />
        <rect x="30.5" y="11" width="6.5" height="26" rx="2" fill="#fde047" />
        <path
          d="M12 20.5 L23 13 L34 9.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  sql: {
    shape: 'hex',
    bg: '#157347',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <ellipse
          cx="24"
          cy="15"
          rx="11"
          ry="4.2"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
        />
        <path
          d="M13 15v8.5c0 2.3 4.9 4.2 11 4.2s11-1.9 11-4.2V15"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
        />
        <path
          d="M13 23.5V32c0 2.3 4.9 4.2 11 4.2s11-1.9 11-4.2v-8.5"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.6"
        />
      </svg>
    ),
  },
  lightgbm: {
    shape: 'circle',
    bg: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <circle cx="24" cy="13" r="4" fill="#1a73e8" />
        <circle cx="15" cy="27" r="4" fill="#0f9d58" />
        <circle cx="33" cy="27" r="4" fill="#ea4335" />
        <circle cx="24" cy="36" r="3.4" fill="#fbbc04" />
        <path
          d="M21.8 16.5 L17 23.5 M26.2 16.5 L31 23.5 M18.2 29.8 L21.6 33.4 M29.8 29.8 L26.4 33.4"
          stroke="#111318"
          strokeWidth="2.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
  'scipy-milp': {
    shape: 'squircle',
    bg: '#0f4c81',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <polygon
          points="24,10 37,20 32,35 16,35 11,20"
          fill="none"
          stroke="#93c5fd"
          strokeWidth="2.4"
        />
        <path
          d="M14 31 C19 18, 28 29, 35 15"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <circle cx="35" cy="15" r="3.4" fill="#f28b82" />
      </svg>
    ),
  },
  catboost: {
    shape: 'circle',
    bg: '#fbbc04',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <path
          d="M14 14 L19.5 19.5 H28.5 L34 14 L35.5 29 C35.5 34 30.5 37 24 37 C17.5 37 12.5 34 12.5 29 Z"
          fill="#111318"
        />
        <circle cx="19.5" cy="26" r="2.2" fill="#fbbc04" />
        <circle cx="28.5" cy="26" r="2.2" fill="#fbbc04" />
        <path
          d="M21.5 31 L24 33 L26.5 31"
          fill="none"
          stroke="#fbbc04"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    ),
  },
  spss: {
    shape: 'squircle',
    bg: '#ffffff',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <path
          d="M10 34 C16 34, 18.5 13, 24 13 C29.5 13, 32 34, 38 34"
          fill="#e8f0fe"
          stroke="#1a73e8"
          strokeWidth="3"
          strokeLinecap="round"
        />
        <line
          x1="24"
          y1="13"
          x2="24"
          y2="34"
          stroke="#d93025"
          strokeWidth="2.2"
          strokeDasharray="3 3"
        />
        <line x1="9" y1="34" x2="39" y2="34" stroke="#111318" strokeWidth="2.4" strokeLinecap="round" />
      </svg>
    ),
  },
  eviews: {
    shape: 'hex',
    bg: '#1d4ed8',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <path
          d="M11 33 L18 24 L24 27 L31 16 L37 19"
          fill="none"
          stroke="#ffffff"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <line
          x1="11"
          y1="30"
          x2="37"
          y2="14"
          stroke="#f28b82"
          strokeWidth="2.2"
          strokeDasharray="3 3"
          strokeLinecap="round"
        />
        <circle cx="18" cy="24" r="2.5" fill="#ffffff" />
        <circle cx="31" cy="16" r="2.5" fill="#ffffff" />
      </svg>
    ),
  },
  minitab: {
    shape: 'squircle',
    bg: '#15803d',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <line x1="10" y1="15" x2="38" y2="15" stroke="#bbf7d0" strokeWidth="1.8" strokeDasharray="3 3" />
        <line x1="10" y1="33" x2="38" y2="33" stroke="#bbf7d0" strokeWidth="1.8" strokeDasharray="3 3" />
        <polyline
          points="11,26 17,19 23,28 29,18 37,22"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="17" cy="19" r="2.4" fill="#fde047" />
        <circle cx="29" cy="18" r="2.4" fill="#fde047" />
      </svg>
    ),
  },
  'react-ts': {
    shape: 'circle',
    bg: '#0f172a',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <circle cx="24" cy="24" r="3" fill="#38bdf8" />
        <ellipse
          cx="24"
          cy="24"
          rx="14"
          ry="5.5"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="14"
          ry="5.5"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
          transform="rotate(60 24 24)"
        />
        <ellipse
          cx="24"
          cy="24"
          rx="14"
          ry="5.5"
          fill="none"
          stroke="#38bdf8"
          strokeWidth="2.2"
          transform="rotate(120 24 24)"
        />
      </svg>
    ),
  },
  git: {
    shape: 'circle',
    bg: '#111318',
    renderIcon: () => (
      <svg viewBox="0 0 48 48" className="h-9 w-9 sm:h-10 sm:w-10" aria-hidden="true">
        <path
          d="M17 14 v20 M17 20 c0 5 14 2 14 8"
          fill="none"
          stroke="#ffffff"
          strokeWidth="2.8"
          strokeLinecap="round"
        />
        <circle cx="17" cy="14" r="3.4" fill="#f05032" stroke="#ffffff" strokeWidth="1.6" />
        <circle cx="17" cy="34" r="3.4" fill="#8ab4f8" stroke="#ffffff" strokeWidth="1.6" />
        <circle cx="31" cy="28" r="3.4" fill="#f05032" stroke="#ffffff" strokeWidth="1.6" />
      </svg>
    ),
  },
};
