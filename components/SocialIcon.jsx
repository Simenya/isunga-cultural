export default function SocialIcon({ platform }) {
  if (platform === "facebook") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M14.5 8H17V4.2c-.43-.06-1.92-.2-3.68-.2-3.67 0-6.18 2.18-6.18 6.2V13H3v4.25h4.14V24h5.08v-6.75h4.05l.64-4.25h-4.69v-2.38C12.22 9.39 12.55 8 14.5 8Z" />
      </svg>
    );
  }

  if (platform === "instagram") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <rect x="3" y="3" width="18" height="18" rx="5" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="12" cy="12" r="4" fill="none" stroke="currentColor" strokeWidth="2" />
        <circle cx="17.4" cy="6.7" r="1.15" />
      </svg>
    );
  }

  if (platform === "tiktok") {
    return (
      <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
        <path d="M12.53.02c1.3-.02 2.6-.01 3.9-.02.08 1.53.63 3.09 1.75 4.17 1.12 1.11 2.7 1.62 4.24 1.79v4.03c-2.02-.07-4.08-.59-5.81-1.9-.01 2.92.01 5.84-.02 8.75-.08 1.4-.54 2.79-1.35 3.94-1.31 1.92-3.58 3.17-5.91 3.21-1.43.08-2.86-.31-4.08-1.03-2.02-1.19-3.44-3.37-3.65-5.72-.18-1.9.47-3.85 1.79-5.26 1.66-1.8 4.22-2.69 6.61-2.25.02 1.48-.04 2.96-.04 4.44-.99-.32-2.15-.23-3.02.37a3.3 3.3 0 0 0-1.5 2.74c.03 1.83 1.7 3.38 3.55 3.22 1.12-.01 2.19-.66 2.77-1.61.29-.51.43-1.08.44-1.67.1-1.79.06-3.57.07-5.36.01-4.03-.01-8.05.02-12.07h.24Z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M7.1 7.5A10.7 10.7 0 0 1 12 6.3c1.7 0 3.4.4 4.9 1.2M4.1 8.7 2.4 6.3l3.4.8M19.9 8.7l1.7-2.4-3.4.8" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="7.1" cy="13" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="16.9" cy="13" r="4.1" fill="none" stroke="currentColor" strokeWidth="1.8" />
      <circle cx="7.1" cy="13" r="1.55" />
      <circle cx="16.9" cy="13" r="1.55" />
      <path d="M11.2 13h1.6L12 14.4 11.2 13Z" />
    </svg>
  );
}
