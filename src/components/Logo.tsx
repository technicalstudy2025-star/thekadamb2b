import { CONTACT_INFO } from '../data/contactInfo';

interface LogoProps {
  className?: string;
  size?: 'sm' | 'md' | 'lg';
}

export function KadambLogo({ className, size = 'md' }: LogoProps) {
  const dimension = size === 'sm' ? 46 : size === 'lg' ? 76 : 56;

  return (
    <span className={`brand-link ${className ?? ''}`}>
      <span
        className="brand-crest"
        style={{ width: `${dimension}px`, height: `${dimension}px` }}
      >
        <img
          src="/images/the-kadamb-logo.jpg"
          alt="The Kadamb Official Logo"
          className="brand-logo-img"
        />
      </span>
      <span className="brand-wordmark">
        <span className="brand-name">{CONTACT_INFO.brandName}</span>
        <span className="brand-tagline">{CONTACT_INFO.tagline}</span>
      </span>
    </span>
  );
}
