const base = { fill: "none", stroke: "currentColor", strokeWidth: 2.2, strokeLinecap: "round", strokeLinejoin: "round" } as const;

export const BackIcon = ({ size = 26 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M15 5l-7 7 7 7" /></svg>
);
export const CheckIcon = ({ size = 22 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2.8}><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
);
export const ArrowUpIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={2.6}><path d="M12 19V5M5.5 11.5L12 5l6.5 6.5" /></svg>
);
export const CopyIcon = ({ size = 20 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><rect x="9" y="9" width="11" height="11" rx="2.5" /><path d="M15 9V6.5A2.5 2.5 0 0012.5 4h-6A2.5 2.5 0 004 6.5v6A2.5 2.5 0 006.5 15H9" /></svg>
);
export const SparkleIcon = ({ size = 28 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 28 28" {...base} strokeWidth={2}><path d="M14 3v6M14 19v6M3 14h6M19 14h6" /></svg>
);
export const GiftIcon = ({ size = 70 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 70 70" fill="none" stroke="#16161A" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" transform="rotate(-8)">
    <rect x="10" y="26" width="50" height="34" rx="3" />
    <path d="M8 26h54M35 26v34M35 26c-5-12-18-14-18-6 0 5 9 6 18 6zM35 26c5-12 18-14 18-6 0 5-9 6-18 6z" />
  </svg>
);
export const HeartIcon = ({ size = 48 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 48 48" fill="none" stroke="#16161A" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
    <path d="M24 40S6 29.5 6 17.5C6 11.7 10.5 8 15.5 8c3.6 0 6.7 2 8.5 5 1.8-3 4.9-5 8.5-5C37.5 8 42 11.7 42 17.5 42 29.5 24 40 24 40z" />
  </svg>
);
export const ChevronDownIcon = ({ size = 16 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base} strokeWidth={3}><path d="M6 9l6 6 6-6" /></svg>
);
export const CloseIcon = ({ size = 18 }: { size?: number }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" {...base}><path d="M6 6l12 12M18 6L6 18" /></svg>
);
