"use client"

import { useState } from "react"

/** Forms on this demo validate and reset, then say that nothing was sent. */
export function DemoForm({ children, action, notice }: { children: React.ReactNode; action: string; notice: string }) {
  const [done, setDone] = useState(false)

  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault()
        event.currentTarget.reset()
        setDone(true)
      }}
    >
      {children}
      <button type="submit" className="btn btn-main">
        {action}
      </button>
      <p role="status" className="min-h-5 text-sm text-ink-soft">
        {done && notice}
      </p>
    </form>
  )
}
