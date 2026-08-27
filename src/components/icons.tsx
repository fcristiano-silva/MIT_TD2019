import type { SVGProps } from 'react';

type IconProps = SVGProps<SVGSVGElement>;

const base = (props: IconProps) => ({
  width: 24,
  height: 24,
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
  ...props,
});

export const HomeIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9a1 1 0 0 0 1 1H9v-5.5a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1V20h2.5a1 1 0 0 0 1-1v-9" />
  </svg>
);

export const NewsIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M4 5.5A1.5 1.5 0 0 1 5.5 4H15v16H5.5A1.5 1.5 0 0 1 4 18.5z" />
    <path d="M15 8h4.5A1.5 1.5 0 0 1 21 9.5v9a1.5 1.5 0 0 1-1.5 1.5H15" />
    <path d="M7 8h5M7 11h5M7 14h3" />
  </svg>
);

export const ForkIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M7 3v6a2 2 0 0 0 4 0V3M9 9v12M17 3c-1.5 1.5-2 3-2 5s.5 4 2 6" />
    <path d="M17 3v18" />
  </svg>
);

export const PlayCircleIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10.5 9v6l5-3z" fill="currentColor" stroke="none" />
  </svg>
);

export const ClubIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 3 3 8v3a9 9 0 0 0 9 9 9 9 0 0 0 9-9V8z" />
    <path d="M9 12l2 2 4-4" />
  </svg>
);

export const AvatarIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="8.5" r="3.5" />
    <path d="M5 20c1-3.5 4-5.5 7-5.5s6 2 7 5.5" />
  </svg>
);

export const CloseIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);

export const PlayIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <path d="M8 5.5v13l11-6.5z" />
  </svg>
);

export const PauseIcon = (props: IconProps) => (
  <svg {...base(props)} fill="currentColor" stroke="none">
    <rect x="7" y="5" width="4" height="14" rx="1" />
    <rect x="14" y="5" width="4" height="14" rx="1" />
  </svg>
);

export const HeartIcon = ({ filled, ...props }: IconProps & { filled?: boolean }) => (
  <svg {...base(props)} fill={filled ? 'currentColor' : 'none'}>
    <path d="M12 20.5s-7.5-4.8-9.8-9.4C0.7 7.8 2.4 4.5 5.8 4c2.1-.3 4 .8 5.2 2.6C12.2 4.8 14.1 3.7 16.2 4c3.4.5 5.1 3.8 3.6 7.1C17.5 15.7 12 20.5 12 20.5z" />
  </svg>
);

export const ChevronDownIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M6 9l6 6 6-6" />
  </svg>
);

export const ArrowLeftIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M19 12H5M11 6l-6 6 6 6" />
  </svg>
);

export const VideoIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="3" y="6" width="13" height="12" rx="2" />
    <path d="M16 10.5 21 8v8l-5-2.5z" />
  </svg>
);

export const SunIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 3v2M12 19v2M4.2 4.2l1.4 1.4M18.4 18.4l1.4 1.4M3 12h2M19 12h2M4.2 19.8l1.4-1.4M18.4 5.6l1.4-1.4" />
  </svg>
);

export const AlertIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 3 2 20h20z" />
    <path d="M12 10v4M12 17h.01" />
  </svg>
);

export const SproutIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <path d="M12 21v-9M12 12c0-3 2-5 5-5-0 3-2 5-5 5ZM12 12C12 9 10 7 7 7c0 3 2 5 5 5Z" />
  </svg>
);

export const StarIcon = ({ filled, ...props }: IconProps & { filled?: boolean }) => (
  <svg {...base(props)} fill={filled ? 'currentColor' : 'none'}>
    <path d="m12 3 2.7 5.9 6.3.7-4.7 4.4 1.2 6.2L12 17.3 6.5 20.2l1.2-6.2-4.7-4.4 6.3-.7z" />
  </svg>
);

export const RadioTvIcon = (props: IconProps) => (
  <svg {...base(props)}>
    <rect x="3" y="7" width="18" height="13" rx="2" />
    <path d="M8 7l3-4 3 4M12 12v4M9.5 14h5" />
  </svg>
);
