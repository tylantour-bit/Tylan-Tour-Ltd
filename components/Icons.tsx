import type { ReactNode } from "react";

type P = { className?: string };

function Line({ className, children }: P & { children: ReactNode }) {
  return (
    <svg
      className={className}
      viewBox="0 0 24 24"
      aria-hidden="true"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.75"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {children}
    </svg>
  );
}

export function WhatsAppIcon({ className }: P) {
  return (
    <svg className={className} viewBox="0 0 24 24" aria-hidden="true" fill="currentColor">
      <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21h.01c5.46 0 9.9-4.45 9.9-9.91A9.85 9.85 0 0 0 12.04 2Zm0 18.15h-.01a8.2 8.2 0 0 1-4.19-1.15l-.3-.18-3.12.82.83-3.04-.2-.31a8.23 8.23 0 0 1-1.26-4.38c0-4.54 3.7-8.24 8.25-8.24a8.2 8.2 0 0 1 8.24 8.25c0 4.54-3.7 8.23-8.24 8.23Zm4.52-6.16c-.25-.12-1.47-.72-1.69-.81-.23-.08-.39-.12-.56.13-.16.24-.64.8-.78.97-.15.16-.29.18-.54.06-.25-.12-1.05-.39-1.99-1.23-.74-.66-1.23-1.47-1.38-1.72-.14-.25-.01-.38.11-.5.11-.11.25-.29.37-.43.12-.15.16-.25.25-.41.08-.17.04-.31-.02-.43-.06-.12-.56-1.34-.76-1.84-.2-.48-.41-.42-.56-.43h-.48a.92.92 0 0 0-.66.31c-.23.25-.87.85-.87 2.07 0 1.22.89 2.4 1.01 2.56.12.17 1.75 2.67 4.23 3.74.59.26 1.05.41 1.41.52.59.19 1.13.16 1.56.1.48-.07 1.47-.6 1.67-1.18.21-.58.21-1.07.15-1.18-.06-.1-.22-.16-.47-.28Z" />
    </svg>
  );
}

export const PhoneIcon = (p: P) => (
  <Line {...p}>
    <path d="M6.6 3.5h2.6l1.4 4.2-2 1.4a11.5 11.5 0 0 0 6.3 6.3l1.4-2 4.2 1.4v2.6a2 2 0 0 1-2.1 2A16.5 16.5 0 0 1 4.6 5.6a2 2 0 0 1 2-2.1Z" />
  </Line>
);
export const MailIcon = (p: P) => (
  <Line {...p}>
    <rect x="3.5" y="5.5" width="17" height="13" rx="2.5" />
    <path d="m4.5 7 7.5 6 7.5-6" />
  </Line>
);
export const ChevronIcon = (p: P) => (
  <Line {...p}>
    <path d="m9 5.5 6.5 6.5L9 18.5" />
  </Line>
);
export const PinIcon = (p: P) => (
  <Line {...p}>
    <path d="M12 21s-6.5-5.6-6.5-11a6.5 6.5 0 0 1 13 0c0 5.4-6.5 11-6.5 11Z" />
    <circle cx="12" cy="10" r="2.4" />
  </Line>
);
export const FlagIcon = (p: P) => (
  <Line {...p}>
    <path d="M5.5 21V4" />
    <path d="M5.5 4.5h11l-2 3.75 2 3.75h-11" />
  </Line>
);
export const CalendarIcon = (p: P) => (
  <Line {...p}>
    <rect x="3.5" y="5" width="17" height="15" rx="2.5" />
    <path d="M3.5 10h17M8 3v4M16 3v4" />
  </Line>
);
export const PeopleIcon = (p: P) => (
  <Line {...p}>
    <circle cx="9" cy="8.5" r="3.2" />
    <path d="M3.5 19.5c.6-3.2 2.8-5 5.5-5s4.9 1.8 5.5 5" />
    <path d="M15.5 5.6a3 3 0 0 1 0 5.8M17.5 14.8c1.6.6 2.7 2.2 3 4.7" />
  </Line>
);
export const PlaneIcon = (p: P) => (
  <Line {...p}>
    <path d="M10.5 13.5 4 11.2l1.2-1.7 7 .6 3.6-4.6c.8-1 2.2-1.3 3-.5.8.8.5 2.2-.5 3l-4.6 3.6.6 7-1.7 1.2-2.3-6.5" />
    <path d="M3.5 20.5h7" />
  </Line>
);
export const TaxiIcon = (p: P) => (
  <Line {...p}>
    <path d="M5 16.5V12l1.8-4.6A1.5 1.5 0 0 1 8.2 6.5h7.6a1.5 1.5 0 0 1 1.4.9L19 12v4.5" />
    <path d="M3.5 16.5h17M5 12h14" />
    <circle cx="7.5" cy="16.5" r="1.8" />
    <circle cx="16.5" cy="16.5" r="1.8" />
    <path d="M10 6.5V4h4v2.5" />
  </Line>
);
export const KeyIcon = (p: P) => (
  <Line {...p}>
    <circle cx="8" cy="14" r="4.5" />
    <path d="m11.3 10.8 8.2-8.3M16.5 5.5l2.5 2.5M14.5 7.5l2 2" />
  </Line>
);
export const WheelIcon = (p: P) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <circle cx="12" cy="12" r="2" />
    <path d="M3.7 10.5c2.6-.9 5.4-1.2 8.3-1.2s5.7.3 8.3 1.2M10.5 13.8 7 19.6M13.5 13.8l3.5 5.8" />
  </Line>
);
export const RouteIcon = (p: P) => (
  <Line {...p}>
    <circle cx="6" cy="18" r="2.2" />
    <circle cx="18" cy="6" r="2.2" />
    <path d="M8.2 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.8" />
  </Line>
);
export const BriefcaseIcon = (p: P) => (
  <Line {...p}>
    <rect x="3.5" y="7" width="17" height="12.5" rx="2.5" />
    <path d="M9 7V5.5A1.5 1.5 0 0 1 10.5 4h3A1.5 1.5 0 0 1 15 5.5V7M3.5 12.5h17" />
  </Line>
);
export const BinocularsIcon = (p: P) => (
  <Line {...p}>
    <circle cx="6.5" cy="16" r="3.5" />
    <circle cx="17.5" cy="16" r="3.5" />
    <path d="M10 16h4M4 14.5 6 5.5h3.5l.5 8M20 14.5 18 5.5h-3.5l-.5 8" />
  </Line>
);
export const MapIcon = (p: P) => (
  <Line {...p}>
    <path d="m3.5 6.5 5.5-2 6 2 5.5-2v13l-5.5 2-6-2-5.5 2Z" />
    <path d="M9 4.5v13M15 6.5v13" />
  </Line>
);
export const BedIcon = (p: P) => (
  <Line {...p}>
    <path d="M3.5 18.5V6M3.5 14.5h17v4M20.5 14.5V12a2.5 2.5 0 0 0-2.5-2.5h-7v5" />
    <circle cx="7" cy="11.5" r="1.8" />
  </Line>
);
export const ShieldIcon = (p: P) => (
  <Line {...p}>
    <path d="M12 3.5 19 6v5.5c0 4.4-3 7.7-7 9-4-1.3-7-4.6-7-9V6Z" />
    <path d="m8.8 12 2.2 2.2 4.2-4.4" />
  </Line>
);
export const TagIcon = (p: P) => (
  <Line {...p}>
    <path d="M3.5 12V4.5a1 1 0 0 1 1-1H12l8.5 8.5-8.5 8.5Z" />
    <circle cx="8" cy="8" r="1.4" />
  </Line>
);
export const ClockIcon = (p: P) => (
  <Line {...p}>
    <circle cx="12" cy="12" r="8.5" />
    <path d="M12 7.5V12l3 2" />
  </Line>
);
export const SeatIcon = (p: P) => (
  <Line {...p}>
    <path d="M7 3.5h5a1.5 1.5 0 0 1 1.5 1.6L13 13h4.5a2 2 0 0 1 2 2v2.5H8.2a2 2 0 0 1-2-1.8L5.5 5.2A1.5 1.5 0 0 1 7 3.5Z" />
    <path d="M9 17.5V21M17 17.5V21" />
  </Line>
);
export const ChatIcon = (p: P) => (
  <Line {...p}>
    <path d="M4.5 18.5V7a2.5 2.5 0 0 1 2.5-2.5h10A2.5 2.5 0 0 1 19.5 7v7a2.5 2.5 0 0 1-2.5 2.5H8Z" />
    <path d="M8.5 9.5h7M8.5 12.5h4.5" />
  </Line>
);
export const CheckIcon = (p: P) => (
  <Line {...p}>
    <path d="m5 12.5 4.5 4.5L19 7.5" />
  </Line>
);
