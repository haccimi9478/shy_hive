import { Suspense } from 'react'
import AiEvaluation from '@/components/AiEvaluation/AiEvaluation'

function AiEvaluationPageContent() {
  return <AiEvaluation />
}

export default function AiEvaluationPage() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AiEvaluationPageContent />
    </Suspense>
  )
}