export default function CloudHorizon() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-x-0 -bottom-px z-10 select-none overflow-hidden"
    >
      <svg
        viewBox="0 0 1440 140"
        fill="none"
        preserveAspectRatio="none"
        className="block h-12 w-full sm:h-20 md:h-28"
      >
        {/* Distant atmospheric mist ridge */}
        <path
          d="M0 98C120 64 248 56 380 74C520 34 684 26 836 62C988 28 1148 36 1284 72C1346 58 1396 64 1440 82V140H0V98Z"
          fill="#f5f5f0"
          fillOpacity="0.12"
        />
        {/* Mid-horizon soft cloud bank */}
        <path
          d="M0 112C142 82 282 86 412 104C548 64 714 58 864 94C1010 62 1176 68 1312 100C1364 88 1406 90 1440 104V140H0V112Z"
          fill="#f5f5f0"
          fillOpacity="0.28"
        />
        {/* Foreground warm editorial cream horizon sealing seamlessly into MetricsBand */}
        <path
          d="M0 124C168 100 324 104 466 120C616 86 788 86 936 116C1086 90 1248 94 1372 118C1400 112 1422 114 1440 120V140H0V124Z"
          fill="#f5e9d2"
        />
      </svg>
    </div>
  );
}
