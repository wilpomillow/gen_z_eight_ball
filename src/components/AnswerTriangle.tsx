"use client"

type Props = {
  lines: string[]
  color: string
}

function tspansFor(lines: string[], lineGap = 10) {
  const L = lines.length
  if (L === 1) return [{ text: lines[0], dy: 0 }]
  if (L === 2)
    return [
      { text: lines[0], dy: -lineGap / 2 },
      { text: lines[1], dy: lineGap }
    ]
  return [
    { text: lines[0], dy: -lineGap },
    { text: lines[1], dy: lineGap },
    { text: lines[2], dy: lineGap }
  ]
}

export default function AnswerTriangle({ lines, color }: Props) {
  const spans = tspansFor(lines, 10)

  return (
    <svg viewBox="0 0 100 100" className="h-full w-full">
      <polygon
        points="50,92 10,22 90,22"
        fill="var(--triangle-fill)"
        stroke="var(--triangle-stroke)"
        strokeWidth="2"
      />

      <text
        x="50"
        y="42"
        textAnchor="middle"
        dominantBaseline="central"
        fontSize="9"
        fill={color}
        className="answer-reveal"
      >
        {spans.map((s, i) => (
          <tspan key={i} x="50" dy={i === 0 ? s.dy : s.dy}>
            {s.text}
          </tspan>
        ))}
      </text>

      <style jsx>{`
        .answer-reveal {
          opacity: 0;
          filter: blur(10px);
          transform: scale(0.98);
          animation: reveal 280ms ease-out forwards;
        }

        @keyframes reveal {
          to {
            opacity: 1;
            filter: blur(0);
            transform: scale(1);
          }
        }
      `}</style>
    </svg>
  )
}
