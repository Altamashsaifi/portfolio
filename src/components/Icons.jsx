import React from 'react';
import ArrowUpRight from 'reicon-react/icons/ArrowUpRight';
import Copy from 'reicon-react/icons/Copy';
import Check from 'reicon-react/icons/Check';
import Envelope from 'reicon-react/icons/Envelope';
import Code from 'reicon-react/icons/Code';
import Globe from 'reicon-react/icons/Globe';
import Link2 from 'reicon-react/icons/Link2';
import GraduationCap from 'reicon-react/icons/GraduationCap';
import AtSign from 'reicon-react/icons/AtSign';
import Plus from 'reicon-react/icons/Plus';

// Official Reicon icons from reicon.dev (reicon-react)
export const IconArrowUpRight = ArrowUpRight;
export const IconCopy = Copy;
export const IconCheck = Check;
export const IconMail = Envelope;
export const IconCode = Code;
export const IconGlobe = Globe;
export const IconLink = Link2;
export const IconGraduationCap = GraduationCap;
export const IconAtSign = AtSign;
export const IconPlus = Plus;

// Brand icons matching Reicon's 24x24 / 1.5px stroke system
export const IconGithub = ({ size = 20, className = '', color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`reicon ${className}`.trim()}
    {...props}
  >
    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
    <path d="M9 18c-4.51 2-5-2-7-2" />
  </svg>
);

export const IconLinkedin = ({ size = 20, className = '', color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`reicon ${className}`.trim()}
    {...props}
  >
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z" />
    <rect x="2" y="9" width="4" height="12" rx="0.5" />
    <circle cx="4" cy="4" r="2" />
  </svg>
);

export const IconX = ({ size = 20, className = '', color = 'currentColor', ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 24 24"
    fill="none"
    stroke={color}
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={`reicon ${className}`.trim()}
    {...props}
  >
    <path d="M4 4l11.733 16h4.267l-11.733-16z" />
    <path d="M4 20l6.768-6.768m2.46-2.46l6.772-6.772" />
  </svg>
);

export const LogoMark = ({ size = 38, className = '', ...props }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width={size}
    height={size}
    fill="none"
    viewBox="-3.093 -3.093 206.186 206.186"
    className={className}
    {...props}
  >
    <g transform="translate(100 100) scale(1.18) rotate(0) translate(-100 -100)">
      <g clipPath="url(#cs_clip_arrow_2)">
        <mask
          id="cs_mask_arrow_2"
          width="200"
          height="200"
          x="0"
          y="0"
          maskUnits="userSpaceOnUse"
          style={{ maskType: 'alpha' }}
        >
          <path
            fill="#fff"
            fillRule="evenodd"
            d="m100 24.78 75 150-75-53.508-75 53.509Z"
            clipRule="evenodd"
          />
        </mask>
        <g mask="url(#cs_mask_arrow_2)">
          <path fill="#fff" d="M200 0H0v200h200z" />
          <path fill="url(#paint0_linear_arrow_2)" fillOpacity=".55" d="M200 0H0v200h200z" />
          <g filter="url(#filter0_f_arrow_2)">
            <path fill="#000000" d="M140 20H60v120h80z" />
            <path fill="#ffffff" fillOpacity=".4" d="M190 90H80v100h110z" />
            <path fill="#050505" fillOpacity=".7" d="M120 70H20v120h100z" />
          </g>
        </g>
      </g>
      <defs>
        <linearGradient
          id="paint0_linear_arrow_2"
          x1="186.5"
          x2="37"
          y1="37"
          y2="186.5"
          gradientUnits="userSpaceOnUse"
        >
          <stop stopColor="#824545" />
          <stop offset="1" stopColor="#000000" />
        </linearGradient>
        <clipPath id="cs_clip_arrow_2">
          <path fill="#000000" d="M0 0h200v200H0z" />
        </clipPath>
        <filter
          id="filter0_f_arrow_2"
          width="340"
          height="340"
          x="-70"
          y="-70"
          colorInterpolationFilters="sRGB"
          filterUnits="userSpaceOnUse"
        >
          <feFlood floodOpacity="0" result="BackgroundImageFix" />
          <feBlend in="SourceGraphic" in2="BackgroundImageFix" result="shape" />
          <feGaussianBlur result="effect1_foregroundBlur_arrow_2" stdDeviation="28" />
        </filter>
      </defs>
    </g>
  </svg>
);
