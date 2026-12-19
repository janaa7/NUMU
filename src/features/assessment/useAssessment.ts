import { useOutletContext } from 'react-router-dom'
import type { Context } from './AssessmentFlow'

export function useAssessment() {
  return useOutletContext<Context>()
}
