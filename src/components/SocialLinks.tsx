interface SocialLinksProps {
  variant?: 'dark' | 'light';
  showHandleLabel?: boolean;
  className?: string;
}

const SOCIAL_PROFILES = [
  {
    name: 'Instagram',
    href: 'https://www.instagram.com/budderflycollection_',
    label: 'Budderfly Collection on Instagram (@budderflycollection_)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <rect x="2" y="2" width="20" height="20" rx="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </svg>
    ),
  },
  {
    name: 'TikTok',
    href: 'https://www.tiktok.com/@budderflycollection_',
    label: 'Budderfly Collection on TikTok (@budderflycollection_)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
      </svg>
    ),
  },
  {
    name: 'YouTube',
    href: 'https://www.youtube.com/@budderflycollection_',
    label: 'Budderfly Collection on YouTube (@budderflycollection_)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </svg>
    ),
  },
  {
    name: 'X',
    href: 'https://x.com/budderflycollection_',
    label: 'Budderfly Collection on X (@budderflycollection_)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M4 4l16 16" />
        <path d="M20 4L4 20" />
      </svg>
    ),
  },
  {
    name: 'Pinterest',
    href: 'https://www.pinterest.com/budderflywear/',
    label: 'Budderfly Collection on Pinterest (@budderflywear)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <circle cx="12" cy="12" r="10" />
        <path d="M8 20l4-9" />
        <path d="M10.7 14c.437 1.263 1.43 2 2.55 2c2.071 0 3.75-1.554 3.75-4a5 5 0 1 0-9.7 1.7" />
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://www.facebook.com/budderflycollection_',
    label: 'Budderfly Collection on Facebook (@budderflycollection_)',
    icon: (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4" aria-hidden="true">
        <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
      </svg>
    ),
  },
];

export function SocialLinks({
  variant = 'dark',
  showHandleLabel = true,
  className = '',
}: SocialLinksProps) {
  const isDark = variant === 'dark';

  return (
    <div className={className}>
      {showHandleLabel && (
        <p
          className={`text-[10px] font-semibold tracking-[0.18em] uppercase ${
            isDark ? 'text-[#C5A567]' : 'text-[#9A7B3E]'
          }`}
        >
          Follow @budderflycollection_
        </p>
      )}
      <div className={`${showHandleLabel ? 'mt-3' : ''} flex flex-wrap items-center gap-2.5`}>
        {SOCIAL_PROFILES.map((social) => (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={social.label}
            title={social.name === 'Pinterest' ? `${social.name} · @budderflywear` : `${social.name} · @budderflycollection_`}
            className={`inline-flex h-10 w-10 items-center justify-center border transition-colors duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 ${
              isDark
                ? 'border-white/20 bg-white/5 text-white/85 hover:border-[#C5A567] hover:bg-white/10 hover:text-white focus-visible:outline-[#C5A567]'
                : 'border-black/15 bg-white text-[#141414]/80 hover:border-[#102017] hover:bg-[#F7F6F2] hover:text-[#102017] focus-visible:outline-[#102017]'
            }`}
          >
            {social.icon}
          </a>
        ))}
      </div>
    </div>
  );
}
