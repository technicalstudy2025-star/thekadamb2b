interface LogoProps {
  className?: string;
}

export function KadambLogo({ className }: LogoProps) {
  return (
    <span className={`brand-link ${className ?? ''}`}>
      <span className="brand-crest">
        <svg
          width="46"
          height="46"
          viewBox="0 0 52 52"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          role="img"
          aria-label="The Kadamb Emblem"
        >
          <rect
            x="2"
            y="2"
            width="48"
            height="48"
            rx="6"
            fill="#FFFFFF"
            stroke="#B68D40"
            strokeWidth="1.5"
          />
          <rect
            x="5.5"
            y="5.5"
            width="41"
            height="41"
            rx="4"
            fill="#FAF6EB"
            stroke="#E5D4AD"
            strokeWidth="1"
          />
          <path
            d="M13 41V23.5C13 16.5964 18.8203 11 26 11C33.1797 11 39 16.5964 39 23.5V41"
            stroke="#8F6B28"
            strokeWidth="1.5"
          />
          <circle cx="26" cy="24.5" r="4.5" stroke="#B68D40" strokeWidth="1.6" fill="#FFFFFF" />
          <path
            d="M26 15.5V18.5M26 30.5V33.5M17 24.5H20M32 24.5H35M19.5 18L21.8 20.3M30.2 28.7L32.5 31M32.5 18L30.2 20.3M21.8 28.7L19.5 31"
            stroke="#B68D40"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path d="M16.5 41H35.5" stroke="#1C1B18" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      </span>
      <span className="brand-wordmark">
        <span className="brand-name">The Kadamb</span>
        <span className="brand-tagline">B2B Furniture &amp; Lighting</span>
      </span>
    </span>
  );
}
