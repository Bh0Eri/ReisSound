import { Link } from "@tanstack/react-router";
export function Logo() {
  return (
    <Link to="/" className="brand" aria-label="Reis Sound, início">
      <svg aria-hidden="true" viewBox="0 0 48 40" width="46" height="40" fill="currentColor">
        <g transform="translate(6 0) skewX(-12)">
          {[9, 20, 32, 40, 22, 31, 16, 8].map((h, i) => (
            <rect key={i} x={i * 5.5} y={(40 - h) / 2} width="3.9" height={h} rx="1.8" />
          ))}
        </g>
      </svg>
      <span>
        Reis <span>Sound</span>
      </span>
    </Link>
  );
}
