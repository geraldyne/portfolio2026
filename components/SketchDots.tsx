export function SketchDots() {
  const dots = [
    {
      color: '#D9482B',
      outline:
        'M9 3.2 C12.4 3.1 14.9 5.8 14.8 9 C14.7 12.3 12 14.8 8.9 14.8 C5.6 14.7 3.1 12.1 3.2 8.9 C3.3 5.9 5.7 3.3 9.4 3.4',
      zigzag:
        'M5.4 10.6 L10.6 5.4 L12.4 5.8 L6.6 12.6 L8.4 13.4 L13.4 8.4 L13.6 10.2 L10.4 13.6',
    },
    {
      color: '#E9B949',
      outline:
        'M31 3.3 C34.2 3.2 36.8 5.9 36.7 9.1 C36.6 12.2 34 14.8 30.9 14.7 C27.7 14.6 25.2 12 25.3 8.8 C25.4 5.8 27.9 3.2 31.3 3.5',
      zigzag:
        'M27.4 10.6 L32.6 5.4 L34.4 5.8 L28.6 12.6 L30.4 13.4 L35.4 8.4 L35.6 10.2 L32.4 13.6',
    },
    {
      color: '#5E8C3A',
      outline:
        'M53 3.1 C56.3 3.2 58.8 5.8 58.7 9 C58.6 12.3 56 14.9 52.8 14.8 C49.6 14.7 47.1 12.2 47.2 9 C47.3 5.9 49.7 3.3 53.3 3.4',
      zigzag:
        'M49.4 10.6 L54.6 5.4 L56.4 5.8 L50.6 12.6 L52.4 13.4 L57.4 8.4 L57.6 10.2 L54.4 13.6',
    },
  ];

  return (
    <svg
      viewBox="0 0 62 18"
      className="h-5 w-[4.4rem]"
      fill="none"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {dots.map((dot) => (
        <g key={dot.color} stroke={dot.color}>
          <path d={dot.outline} strokeWidth="1.6" />
          <path d={dot.zigzag} strokeWidth="1.1" />
        </g>
      ))}
    </svg>
  );
}