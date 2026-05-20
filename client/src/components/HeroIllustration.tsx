/** Flat dashboard hero — people + analytics screen (matches reference mockup) */
export default function HeroIllustration() {
  return (
    <div
      className="relative w-full max-w-[min(100%,520px)] shrink-0 lg:max-w-[540px]"
      aria-hidden
    >
      <svg
        viewBox="0 0 520 320"
        className="h-auto w-full"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <linearGradient
            id="screenGrad"
            x1="140"
            y1="40"
            x2="400"
            y2="220"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#5b21b6" />
            <stop offset="1" stopColor="#4338ca" />
          </linearGradient>
          <linearGradient
            id="floorGrad"
            x1="0"
            y1="280"
            x2="520"
            y2="320"
            gradientUnits="userSpaceOnUse"
          >
            <stop stopColor="#6366f1" stopOpacity="0.15" />
            <stop offset="1" stopColor="#6366f1" stopOpacity="0" />
          </linearGradient>
        </defs>

        <ellipse
          cx="260"
          cy="300"
          rx="220"
          ry="18"
          fill="url(#floorGrad)"
        />

        {/* Main analytics screen */}
        <rect
          x="155"
          y="32"
          width="250"
          height="168"
          rx="14"
          fill="url(#screenGrad)"
        />
        <rect
          x="168"
          y="48"
          width="224"
          height="138"
          rx="8"
          fill="#312e81"
          fillOpacity="0.6"
        />

        {/* Line chart */}
        <path
          d="M188 155 L218 125 L248 140 L278 95 L308 110 L338 75 L368 88"
          stroke="#67e8f9"
          strokeWidth="3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="368" cy="88" r="4" fill="#67e8f9" />

        {/* Pie chart */}
        <circle
          cx="210"
          cy="95"
          r="28"
          fill="#818cf8"
          fillOpacity="0.35"
        />
        <path
          d="M210 95 L210 67 A28 28 0 0 1 232 82 Z"
          fill="#fbbf24"
        />
        <path
          d="M210 95 L232 82 A28 28 0 1 1 198 118 Z"
          fill="#22d3ee"
        />

        {/* Bar blocks on screen */}
        <rect
          x="300"
          y="130"
          width="18"
          height="42"
          rx="4"
          fill="#a78bfa"
        />
        <rect
          x="326"
          y="118"
          width="18"
          height="54"
          rx="4"
          fill="#818cf8"
        />
        <rect
          x="352"
          y="140"
          width="18"
          height="32"
          rx="4"
          fill="#c4b5fd"
        />

        {/* Person 1 — pointing at screen */}
        <circle cx="118" cy="118" r="16" fill="#fcd34d" />
        <path
          d="M118 134 L118 200 L98 248 L138 248 L118 200 Z"
          fill="#6366f1"
        />
        <path
          d="M118 155 L155 100"
          stroke="#fcd34d"
          strokeWidth="8"
          strokeLinecap="round"
        />
        <rect
          x="148"
          y="92"
          width="14"
          height="8"
          rx="2"
          fill="#fcd34d"
        />

        {/* Person 2 — seated with laptop */}
        <circle cx="248" cy="228" r="14" fill="#fda4af" />
        <ellipse
          cx="248"
          cy="268"
          rx="36"
          ry="10"
          fill="#4c1d95"
          fillOpacity="0.5"
        />
        <path
          d="M232 242 L232 268 L264 268 L264 242 Z"
          fill="#4338ca"
        />
        <rect
          x="218"
          y="256"
          width="60"
          height="6"
          rx="2"
          fill="#94a3b8"
        />
        <rect
          x="224"
          y="248"
          width="48"
          height="32"
          rx="4"
          fill="#1e293b"
        />
        <rect
          x="228"
          y="252"
          width="40"
          height="22"
          rx="2"
          fill="#312e81"
        />

        {/* Person 3 — standing with tablet */}
        <circle cx="400" cy="128" r="15" fill="#7dd3fc" />
        <path
          d="M400 143 L400 210 L382 252 L418 252 L400 210 Z"
          fill="#7c3aed"
        />
        <rect
          x="388"
          y="168"
          width="24"
          height="32"
          rx="4"
          fill="#1e293b"
        />
        <rect
          x="392"
          y="172"
          width="16"
          height="22"
          rx="2"
          fill="#4338ca"
        />

        {/* Decorative dots */}
        <circle cx="72" cy="72" r="6" fill="#6366f1" fillOpacity="0.4" />
        <circle cx="448" cy="56" r="8" fill="#22d3ee" fillOpacity="0.35" />
        <circle cx="460" cy="200" r="5" fill="#fbbf24" fillOpacity="0.5" />
      </svg>
    </div>
  );
}
