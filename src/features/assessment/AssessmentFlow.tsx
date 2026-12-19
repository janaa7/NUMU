import { useState, useEffect } from 'react'
import { Outlet, useLocation } from 'react-router-dom'
import type { Answer } from './stitchPreview'

type Session = {
  index: number
  answers: Record<string, Answer>
  paused: boolean
}
export type Context = {
  session: Session
  update: (changes: Partial<Session>) => void
}
export function AssessmentFlow() {
  const [session, setSession] = useState<Session>({
    index: 0,
    answers: {},
    paused: false,
  })
  const { pathname } = useLocation()
  useEffect(() => {
    window.scrollTo(0, 0)
  }, [pathname, session.index])
  function update(changes: Partial<Session>) {
    setSession((old) => ({ ...old, ...changes }))
  }
  return <Outlet context={{ session, update } satisfies Context} />
}
