export default function HitEffect() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20 flex items-center justify-center">
      <div className="hit-effect relative flex items-center justify-center">
        <svg
          className="hit-heart-left absolute w-36 h-36"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M32 56 L10 34 C4 28 4 18 10 12 C16 6 25 6 30 12 L28 18 L31 22 L27 28 L31 34 L28 42 L32 56 Z"
            fill="#ef4444"
            stroke="#1e293b"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>

        <svg
          className="hit-heart-right absolute w-36 h-36"
          viewBox="0 0 64 64"
          fill="none"
        >
          <path
            d="M32 56 L54 34 C60 28 60 18 54 12 C48 6 39 6 34 12 L36 18 L33 22 L37 28 L33 34 L36 42 L32 56 Z"
            fill="#ef4444"
            stroke="#1e293b"
            strokeWidth="1.8"
            strokeLinejoin="round"
          />
        </svg>

        <span className="hit-minus absolute text-5xl font-bold text-red-400 drop-shadow">
          -1
        </span>
      </div>
    </div>
  );
}
