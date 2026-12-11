/**
 * The Nexus editorial figure: containers on a conveyor, one of them in review.
 *
 * A placeholder for a real photograph of the floor, and a drawing rather than a
 * screenshot, so it carries no product UI it cannot verify. The container stack
 * is the mechanism the page describes: one issue, one fresh container, one
 * result lifted out. The packet rides the same ambient travel the design system
 * publishes, and every container is visible with the motion stopped.
 *
 * It is decorative: the band's title and description carry the meaning.
 */
export function EditorialFloor() {
  return (
    <svg
      viewBox="0 0 1200 675"
      role="presentation"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
      className="h-full w-full"
    >
      <rect width="1200" height="675" className="fill-accent" />

      <g className="text-muted-foreground" fill="none" stroke="currentColor">
        <circle cx="600" cy="305" r="170" strokeDasharray="6 10" strokeWidth="2.5" />
        <circle cx="600" cy="305" r="105" strokeDasharray="3 8" strokeWidth="2" />
      </g>

      <g className="text-foreground" stroke="currentColor" strokeWidth="3" fill="none">
        <path d="M 80 465 H 1120" strokeWidth="4" />
        <path d="M 80 465 L 150 415 H 1050 L 1120 465" />
        <path d="M 80 465 L 150 515 H 1050 L 1120 465" />
        {Array.from({ length: 10 }, (_, index) => (
          <path key={index} d={`M ${170 + index * 94} 415 V 515`} />
        ))}
      </g>

      <g className="text-foreground" fill="currentColor" stroke="currentColor">
        {Array.from({ length: 5 }, (_, index) => {
          const x = 155 + index * 185
          const review = index === 3
          return (
            <g key={index}>
              <rect
                x={x}
                y="270"
                width="120"
                height="105"
                rx="8"
                opacity={review ? 0.6 : 0.4}
                strokeWidth={review ? 4 : 2.5}
              />
              <rect
                x={x + 14}
                y="288"
                width="92"
                height="12"
                rx="3"
                opacity={review ? 0.95 : 0.75}
                strokeWidth="0"
              />
              <rect
                x={x + 14}
                y="314"
                width="64"
                height="10"
                rx="3"
                opacity={review ? 0.85 : 0.58}
                strokeWidth="0"
              />
              <rect
                x={x + 14}
                y="340"
                width="80"
                height="10"
                rx="3"
                opacity={review ? 0.85 : 0.58}
                strokeWidth="0"
              />
            </g>
          )
        })}
      </g>

      <g className="text-primary" fill="currentColor">
        <rect x="802" y="246" width="28" height="56" rx="6" opacity="1" />
        <rect
          x="165"
          y="451"
          width="44"
          height="28"
          rx="6"
          className="prism-ambient-travel"
        />
      </g>
    </svg>
  )
}
