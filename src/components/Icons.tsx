export function ChefHatIcon({ className = "brand-icon" }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 40 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <path
        d="M10.5 23.5V29.5C10.5 30.6046 11.3954 31.5 12.5 31.5H27.5C28.6046 31.5 29.5 30.6046 29.5 29.5V23.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M10.5 26.5H29.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
      <path
        d="M10.5 23.5C6.91015 23.5 4 20.5899 4 17C4 13.788 6.32924 11.1204 9.39412 10.5947C10.4272 6.80123 13.8902 4 18 4C18.7059 4 19.3924 4.08256 20.0507 4.23859C20.7091 4.08256 21.3956 4 22.1015 4C26.2113 4 29.6743 6.80123 30.7074 10.5947C33.7723 11.1204 36.1015 13.788 36.1015 17C36.1015 20.5899 33.1913 23.5 29.6015 23.5"
        stroke="currentColor"
        strokeWidth="1.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M16 14.5C16 13.1 17.5 12 20 12C22.5 12 24 13.1 24 14.5"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
        opacity="0.65"
      />
    </svg>
  );
}

export function CalendarIcon({ className = "icon-sm" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <rect
        x="2.75"
        y="4.25"
        width="14.5"
        height="13"
        rx="2.25"
        stroke="currentColor"
        strokeWidth="1.5"
      />
      <path d="M2.75 8.25H17.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M6.5 2.5V5.25M13.5 2.5V5.25"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
      <circle cx="7" cy="11.75" r="0.9" fill="currentColor" />
      <circle cx="10" cy="11.75" r="0.9" fill="currentColor" />
      <circle cx="13" cy="11.75" r="0.9" fill="currentColor" />
    </svg>
  );
}

export function ArrowRightIcon({ className = "icon-arrow" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.5 10H15.5M15.5 10L11 5.5M15.5 10L11 14.5"
        stroke="currentColor"
        strokeWidth="1.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function UserIcon({ className = "input-icon" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="6.5" r="3.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M4 16.5C4.5 13.4 6.9 11.75 10 11.75C13.1 11.75 15.5 13.4 16 16.5"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function PhoneIcon({ className = "input-icon" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <path
        d="M4.2 3.5H7.2L8.7 7.1L6.7 8.4C7.6 10.3 9.2 11.9 11.1 12.8L12.4 10.8L16 12.3V15.3C16 16.1 15.3 16.8 14.5 16.8C8.5 16.4 3.6 11.5 3.2 5.5C3.2 4.4 3.6 3.5 4.2 3.5Z"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function ClockIcon({ className = "input-icon" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 20 20" fill="none" aria-hidden="true">
      <circle cx="10" cy="10" r="7.25" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 6V10L12.75 11.75"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function LeafArtLeft() {
  return (
    <svg
      className="leaf-art leaf-art-left"
      viewBox="0 0 180 260"
      fill="none"
      aria-hidden="true"
    >
      <path d="M-10 245C35 190 78 135 128 65" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M18 205C8 168 25 135 60 128C54 166 40 192 18 205Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M52 162C88 158 122 140 132 108C96 112 68 130 52 162Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M74 134C64 98 80 65 112 52C110 88 98 114 74 134Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M98 102C128 96 154 78 162 48C130 54 108 72 98 102Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M114 74C108 44 122 18 148 8C146 38 136 58 114 74Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function LeafArtRight() {
  return (
    <svg
      className="leaf-art leaf-art-right"
      viewBox="0 0 190 250"
      fill="none"
      aria-hidden="true"
    >
      <path d="M185 240C138 182 95 122 48 48" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M150 196C110 192 78 172 68 140C106 144 134 164 150 196Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M120 156C132 118 118 82 86 68C86 106 98 134 120 156Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M92 116C58 110 30 90 22 60C56 66 80 84 92 116Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M72 82C80 50 66 22 40 12C42 42 52 64 72 82Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

export function LeafArtReservation() {
  return (
    <svg
      className="leaf-art leaf-art-res"
      viewBox="0 0 180 180"
      fill="none"
      aria-hidden="true"
    >
      <path d="M175 10C132 54 90 92 38 140" stroke="currentColor" strokeWidth="1.1" />
      <path
        d="M142 42C108 38 78 52 64 82C98 84 126 70 142 42Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M108 76C116 108 102 138 72 152C74 118 86 92 108 76Z"
        stroke="currentColor"
        strokeWidth="1"
      />
      <path
        d="M74 106C44 104 20 118 10 144C40 144 62 130 74 106Z"
        stroke="currentColor"
        strokeWidth="1"
      />
    </svg>
  );
}

