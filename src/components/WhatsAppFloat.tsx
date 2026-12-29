// Set your business WhatsApp number with country code (e.g., '9198XXXXXXXX')
const WHATSAPP_BUSINESS_NUMBER = '';

export function WhatsAppFloat() {
  const prefilledText = encodeURIComponent(
    'Hello The Kadamb B2B Team, I would like to request your B2B trade catalogue and bulk order details.',
  );

  const href = WHATSAPP_BUSINESS_NUMBER
    ? `https://wa.me/${WHATSAPP_BUSINESS_NUMBER}?text=${prefilledText}`
    : `https://wa.me/?text=${prefilledText}`;

  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      className="whatsapp-float"
      aria-label="Chat with The Kadamb B2B Team on WhatsApp"
      title="Chat on WhatsApp"
    >
      <span className="whatsapp-float-icon" aria-hidden="true">
        <svg
          width="22"
          height="22"
          viewBox="0 0 24 24"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M12 2.25C6.62 2.25 2.25 6.53 2.25 11.81C2.25 13.71 2.82 15.55 3.9 17.13L2.5 21.75L7.31 20.41C8.76 21.19 10.36 21.6 12 21.6C17.38 21.6 21.75 17.32 21.75 12.04C21.75 6.76 17.38 2.25 12 2.25Z"
            fill="#25D366"
          />
          <path
            d="M16.57 14.57C16.37 15.12 15.43 15.61 14.95 15.69C14.52 15.76 13.97 15.81 13.36 15.62C12.98 15.5 12.5 15.33 11.89 15.07C9.31 13.96 7.64 11.35 7.51 11.18C7.39 11.01 6.46 9.79 6.46 8.53C6.46 7.27 7.11 6.65 7.36 6.39C7.58 6.16 7.87 6.08 8.07 6.08C8.25 6.08 8.42 6.09 8.57 6.1C8.73 6.11 8.95 6.04 9.16 6.54C9.38 7.07 9.91 8.34 9.97 8.47C10.04 8.6 10.09 8.75 10 8.92C9.91 9.09 9.85 9.2 9.72 9.35C9.59 9.5 9.46 9.69 9.34 9.81C9.22 9.94 9.09 10.08 9.23 10.33C9.38 10.57 9.88 11.39 10.63 12.06C11.6 12.92 12.41 13.19 12.66 13.31C12.91 13.43 13.06 13.41 13.21 13.24C13.36 13.07 13.86 12.49 14.03 12.24C14.2 11.99 14.37 12.03 14.61 12.12C14.85 12.21 16.12 12.83 16.38 12.96C16.64 13.09 16.81 13.15 16.87 13.26C16.93 13.37 16.93 13.92 16.57 14.57Z"
            fill="#FFFFFF"
          />
        </svg>
      </span>
      <span className="whatsapp-float-label">WhatsApp B2B</span>
    </a>
  );
}
