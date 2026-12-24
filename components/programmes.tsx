"use client"

import { useState } from "react"

const PROGRAMMES = [
  {
    name: "AI and neural networks",
    weeks: 16,
    level: "Advanced",
    text: "Train deep learning models and put them into production.",
    topics: ["TensorFlow", "PyTorch", "Computer vision", "NLP", "MLOps"],
  },
  {
    name: "Full-stack engineering",
    weeks: 20,
    level: "Intermediate",
    text: "Build web applications from the interface to the cloud they run on.",
    topics: ["React", "Node.js", "Docker", "AWS", "GraphQL"],
  },
  {
    name: "Data engineering",
    weeks: 18,
    level: "Advanced",
    text: "Design data pipelines, live analytics and distributed systems.",
    topics: ["Apache Spark", "Kafka", "Snowflake", "Python", "Kubernetes"],
  },
  {
    name: "Cybersecurity",
    weeks: 14,
    level: "Expert",
    text: "Find threats, test systems ethically and design secure architecture.",
    topics: ["Penetration testing", "SIEM", "Cloud security", "Forensics", "Compliance"],
  },
]
const MAX_WEEKS = 20

/** Every programme drawn on one calendar: one square is one week. */
export function Programmes() {
  const [open, setOpen] = useState(1)
  const current = PROGRAMMES[open]

  return (
    <div className="grid overflow-hidden rounded-2xl border border-rule bg-white lg:grid-cols-[3fr_2fr]">
      <div className="flex flex-col p-3 sm:p-5">
        <div className="flex justify-between px-3 pb-2 pt-1 text-sm text-ink-dim" aria-hidden>
          <span>Week 1</span>
          <span>Week {MAX_WEEKS}</span>
        </div>
        {PROGRAMMES.map((programme, i) => (
          <button
            key={programme.name}
            type="button"
            aria-pressed={i === open}
            onClick={() => setOpen(i)}
            className={`flex w-full flex-1 flex-col justify-center rounded-xl p-3 text-left transition-colors duration-150 ${i === open ? "bg-sheet" : "hover:bg-sheet/60"}`}
          >
            <span className="mb-3 flex items-baseline justify-between gap-4">
              <span className="font-medium">{programme.name}</span>
              <span className="shrink-0 text-sm tabular-nums text-ink-soft">{programme.weeks} weeks</span>
            </span>
            <span className="grid grid-cols-[repeat(20,minmax(0,1fr))] gap-[3px] sm:gap-1" aria-hidden>
              {Array.from({ length: MAX_WEEKS }, (_, week) => (
                <span
                  key={week}
                  className={`aspect-square rounded-[3px] transition-colors duration-150 ${
                    week >= programme.weeks ? "bg-rule/60" : i === open ? "bg-green" : "bg-green-pale"
                  }`}
                />
              ))}
            </span>
          </button>
        ))}
      </div>
      <div className="flex flex-col border-t border-rule p-6 sm:p-8 lg:border-l lg:border-t-0" aria-live="polite">
        <h3 className="text-2xl">{current.name}</h3>
        <p className="mt-2 text-ink-soft">{current.text}</p>
        <dl className="mt-6 grid grid-cols-2 gap-4">
          <div>
            <dt className="text-sm text-ink-dim">Length</dt>
            <dd className="font-medium tabular-nums">{current.weeks} weeks</dd>
          </div>
          <div>
            <dt className="text-sm text-ink-dim">Level</dt>
            <dd className="font-medium">{current.level}</dd>
          </div>
        </dl>
        <p className="mt-6 text-sm text-ink-dim">You will work with</p>
        <ul className="mt-2 divide-y divide-rule border-y border-rule">
          {current.topics.map((topic) => (
            <li key={topic} className="py-2.5">
              {topic}
            </li>
          ))}
        </ul>
        <a href="#contact" className="btn btn-main mt-8">
          Ask about this programme
        </a>
      </div>
    </div>
  )
}
