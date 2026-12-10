export function HandwrittenNote({
  text,
  arrowDirection = 'down-right',
  className = '',
}: {
  text: string;
  arrowDirection?: 'down-right' | 'down-left' | 'up-left';
  className?: string;
}) {
  if (!text) return null;

  return (
    <div className={`inline-flex flex-col items-center select-none pointer-events-none ${className}`}>
      <span className="font-handwritten text-xl sm:text-2xl leading-tight text-[#5c6574] dark:text-[#f3c26b]/90 text-center">
        {text}
      </span>
      {arrowDirection === 'down-right' && (
        <svg
          viewBox="0 0 64 38"
          className="w-12 h-8 text-[#e7763e] dark:text-[#f3c26b] mt-0.5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M8 6 C22 10, 38 18, 48 30"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M39 30 L49 31 L48 21"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {arrowDirection === 'down-left' && (
        <svg
          viewBox="0 0 64 38"
          className="w-12 h-8 text-[#e7763e] dark:text-[#f3c26b] mt-0.5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M54 6 C38 10, 24 18, 15 30"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M15 21 L14 31 L24 30"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
      {arrowDirection === 'up-left' && (
        <svg
          viewBox="0 0 64 38"
          className="w-12 h-8 text-[#e7763e] dark:text-[#f3c26b] mt-0.5"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M52 30 C36 28, 22 18, 15 7"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M13 15 L15 6 L24 10"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      )}
    </div>
  );
}

export function DoodleUnderline({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 180 18"
      className={`w-36 sm:w-44 h-4 text-[#e7763e] dark:text-[#f3c26b] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path
        d="M4 11 C28 4, 48 15, 76 9 C104 3, 132 14, 174 7"
        stroke="currentColor"
        strokeWidth="3.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function DoodleSpark({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 32"
      className={`w-7 h-6 text-[#e7763e] dark:text-[#f3c26b] ${className}`}
      fill="none"
      aria-hidden="true"
    >
      <path d="M6 22 L14 8" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M16 24 L27 14" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
      <path d="M20 28 L32 25" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    </svg>
  );
}
