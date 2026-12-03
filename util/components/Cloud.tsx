type CloudProps = {
  className?: string;
};

export default function Cloud({ className = "" }: CloudProps) {
  return (
    <svg viewBox="0 0 220 80" fill="none" aria-hidden="true" className={className}>
      <path
        d="M28 58c-14 0-22-10-20-22 2-12 14-18 26-14 4-14 22-22 38-16 10-12 32-14 44-4 16-10 42-6 50 12 16-2 36 10 34 26 18 2 22 22 6 32H28Z"
        fill="#F5F5F0"
        fillOpacity="0.78"
      />
    </svg>
  );
}
