/**
 * Símbolo do EcoQuiz: uma folha cuja nervura central forma um cifrão —
 * sustentabilidade e economia na mesma forma.
 */
export default function Logo({ size = 40, title, idSuffix = 'main', className }) {
  const gradientId = `ecoquiz-logo-${idSuffix}`;
  const decorative = !title;

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 40 40"
      className={className}
      role={decorative ? undefined : 'img'}
      aria-hidden={decorative ? true : undefined}
      aria-label={decorative ? undefined : title}
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#2FBF71" />
          <stop offset="1" stopColor="#123D2A" />
        </linearGradient>
      </defs>
      <rect width="40" height="40" rx="11" fill={`url(#${gradientId})`} />
      <rect x="0.5" y="0.5" width="39" height="39" rx="10.5" fill="none" stroke="rgba(255,255,255,.22)" />
      <g
        transform="rotate(32 20 20)"
        fill="none"
        stroke="#fff"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path
          d="M20 7.5C13 11.5 10.6 17.5 12.6 23.6 13.9 27.6 16.7 30.4 20 31.5 23.3 30.4 26.1 27.6 27.4 23.6 29.4 17.5 27 11.5 20 7.5Z"
          fill="rgba(255,255,255,.18)"
          strokeWidth="1.6"
        />
        <path d="M20 31.5V35" strokeWidth="1.8" />
        <path
          d="M22.9 15.6c-.7-1-1.9-1.5-3-1.5-1.7 0-2.9.9-2.9 2.2 0 3.1 6.1 2 6.1 5.4 0 1.4-1.3 2.4-3.1 2.4-1.4 0-2.6-.6-3.3-1.6M20 12.4v14.2"
          strokeWidth="1.9"
        />
      </g>
    </svg>
  );
}
